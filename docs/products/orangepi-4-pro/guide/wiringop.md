---
title: WiringOP 与 40Pin 外设测试
description: 使用官方预装的 wiringOP 与 wiringOP-Python 控制 Orange Pi 4 Pro 的 GPIO，并测试 SPI3、I2C、UART7、PWM 的完整命令与接线要点。
slug: wiringop
sidebar_position: 23
---

# WiringOP 与 40Pin 外设测试

Orange Pi 官方 Linux 镜像已经**预装了 wiringOP**，可以直接用 `gpio` 命令控制 40Pin 的 GPIO，并验证 SPI、I2C、UART、PWM 是否工作正常。本页整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.16～3.18 节。

:::note
开始前请先按 [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio) 启用对应的 SPI / I2C / UART / PWM 功能并重启，否则系统中不会出现对应的设备节点。
:::

## 确认 wiringOP 可用

```bash
gpio readall
```

能打印出 40Pin 的物理引脚、wPi 序号、GPIO 名称与当前模式，说明 wiringOP 已预装并可正常使用。**后续命令中的数字参数（如 `2`）都是 wPi 序号**，不是物理引脚号，请以 `gpio readall` 的输出为准。

如果 wiringOP 需要更新或重装，源码需要拉取 `next` 分支（注意 `-b next` 参数）；系统里也自带了源码 `/usr/src/wiringOP`：

```bash
sudo apt update
sudo apt install -y git
git clone https://github.com/orangepi-xunlong/wiringOP.git -b next
cd wiringOP
sudo ./build clean
sudo ./build
```

> `orangepi-build` 中编译好的 deb 包位于 `orangepi-build/external/cache/debs/arm64/wiringpi_x.xx.deb`。

## GPIO 输出与上下拉

以下示例中 wPi 序号 `2` 对应手册演示的物理引脚 7 号引脚（接线前请用 `gpio readall` 核对）。

```bash title="设置输出模式并输出高/低电平"
gpio mode 2 out     # 设置为输出模式
gpio write 2 0      # 输出低电平（万用表测约 0V）
gpio write 2 1      # 输出高电平（万用表测约 3.3V）
```

```bash title="输入模式与上下拉电阻"
gpio mode 2 in      # 设置为输入模式
gpio mode 2 up      # 设置上拉，gpio read 2 读到 1
gpio read 2
gpio mode 2 down    # 设置下拉，gpio read 2 读到 0
gpio read 2
```

其他引脚只需要把 wPi 序号换成 `gpio readall` 中对应的数字即可。

## SPI3 测试

Orange Pi 4 Pro 可用的 SPI 为 **SPI3**，对应引脚：MOSI 19、MISO 21、CLK 23、CS 24。

1. 按 [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio) 在 `orangepi-config` 的 `System → Hardware` 中勾选并保存 **SPI**，重启。
2. 确认设备节点存在：

```bash
ls /dev/spidev*
# /dev/spidev3.0
```

3. 不短接 MOSI 与 MISO 时运行测试，TX 和 RX 数据不一致属正常现象：

```bash
sudo spidev_test -v -D /dev/spidev3.0
```

4. 用杜邦线短接 SPI3 的 MOSI（19 号）与 MISO（21 号）引脚后再运行同一命令，如果 TX 与 RX 数据完全一致，说明 SPI3 通信正常。

## I2C 测试

Orange Pi 4 Pro 有 **I2C0～I2C3 共 4 组 I2C 总线**，对应引脚见 [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio) 的引脚对照表。

1. 在 `orangepi-config` 的 `System → Hardware` 中勾选 **I2C**，保存并重启。
2. 确认设备节点：

```bash
ls /dev/i2c-*
# /dev/i2c-0 /dev/i2c-1 /dev/i2c-2 /dev/i2c-3 等
```

3. 安装 i2c-tools：

```bash
sudo apt-get update
sudo apt-get install -y i2c-tools
```

4. 在对应总线的 SDA/SCL 引脚接上 I2C 设备（按外设要求接 3.3V 或 5V 电源并共地），用 `i2cdetect` 扫描地址：

```bash
sudo i2cdetect -y -r 0   # 扫描 I2C0
sudo i2cdetect -y -r 1   # 扫描 I2C1
sudo i2cdetect -y -r 2   # 扫描 I2C2
sudo i2cdetect -y -r 3   # 扫描 I2C3
```

能看到外接设备的 7 位地址即说明该路 I2C 正常。

## UART7 测试

1. 在 `orangepi-config` 的 `System → Hardware` 中勾选 **UART**，保存并重启。
2. 确认设备节点：

```bash
ls /dev/ttyS*
# /dev/ttyS0 /dev/ttyS1 /dev/ttyS6 /dev/ttyS7
```

3. 用杜邦线短接 UART7 的 TX（6 号）与 RX（8 号）引脚做回环。
4. 运行测试命令，如果持续打印 `Out: 0: -> 0`、`Out: 1: -> 1` 等回环数据，说明串口通信正常（按 `Ctrl+C` 退出）：

```bash
gpio serial /dev/ttyS7
```

## PWM 测试（/sys/class/pwm）

Orange Pi 4 Pro 共 8 路 PWM：S_PWM0_2、PWM0_0、PWM0_2、PWM0_3、PWM0_4、PWM0_5、PWM0_6、PWM0_7，对应引脚见 [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio)。

1. 在 `orangepi-config` 的 `System → Hardware` 中勾选需要使用的 PWM（如 `pwm0`），保存并重启。
2. 以下操作请在 **root** 用户下进行。以 `pwm0`（PWM0_0，29 号引脚）输出 50Hz 方波为例，`period` 与 `duty_cycle` 的单位是纳秒：

```bash
echo 0 > /sys/class/pwm/pwmchip0/export
echo 20000000 > /sys/class/pwm/pwmchip0/pwm0/period      # 20ms = 50Hz
echo 1000000 > /sys/class/pwm/pwmchip0/pwm0/duty_cycle   # 1ms 高电平
echo 1 > /sys/class/pwm/pwmchip0/pwm0/enable
```

3. S_PWM0_2（7 号引脚）在另一个控制器 `pwmchip20` 的通道 2 上，测试方法相同：

```bash
echo 2 > /sys/class/pwm/pwmchip20/export
echo 20000000 > /sys/class/pwm/pwmchip20/pwm2/period
echo 1000000 > /sys/class/pwm/pwmchip20/pwm2/duty_cycle
echo 1 > /sys/class/pwm/pwmchip20/pwm2/enable
```

4. 其余 PWM（pwm2、pwm3 等）在 `pwmchip0` 上把导出编号和 `pwmN` 目录替换为对应通道即可。

:::tip
想把某个通道关掉时，向对应 `enable` 写入 `0` 即可。修改 `period` / `duty_cycle` 前请确认当前通道未启用，或按“先改周期再使能”的顺序操作。
:::

## wiringOP-Python

`wiringOP-Python` 是 wiringOP 的 Python 绑定，可操作 GPIO、I2C、SPI 和 UART。以下所有命令均在 **root** 用户下执行。

### 安装

```bash
sudo apt-get update
sudo apt-get -y install git swig python3-dev python3-setuptools
git clone --recursive https://github.com/orangepi-xunlong/wiringOP-Python -b next
cd wiringOP-Python
git submodule update --init --remote
python3 generate-bindings.py > bindings.i
sudo python3 setup.py install
```

> `--recursive` 会同时拉取依赖的 wiringOP 源码，请确保网络正常。如果 GitHub 下载困难，系统自带源码在 `/usr/src/wiringOP-Python`。

验证安装：

```bash
python3 -c "import wiringpi; help(wiringpi)"
```

### GPIO 示例

wPi 序号同样通过 wiringOP 的 `gpio readall` 查看。命令行一行示例（wPi 序号 2）：

```bash
python3 -c "import wiringpi; from wiringpi import GPIO; wiringpi.wiringPiSetup(); wiringpi.pinMode(2, GPIO.OUTPUT); wiringpi.digitalWrite(2, GPIO.LOW)"
python3 -c "import wiringpi; from wiringpi import GPIO; wiringpi.wiringPiSetup(); wiringpi.pinMode(2, GPIO.OUTPUT); wiringpi.digitalWrite(2, GPIO.HIGH)"
```

也可以进入 `python3` 交互模式：

```python
>>> import wiringpi
>>> from wiringpi import GPIO
>>> wiringpi.wiringPiSetup()
0
>>> wiringpi.pinMode(2, GPIO.OUTPUT)
>>> wiringpi.digitalWrite(2, GPIO.HIGH)   # 输出 3.3V 高电平
>>> wiringpi.digitalWrite(2, GPIO.LOW)    # 输出低电平
```

模块还提供 `I2C`、`Serial` 等类用于 I2C 与串口操作，具体接口可在 `python3 -c "import wiringpi; help(wiringpi)"` 中查看。

## Android 下的 40Pin

Android 13 镜像也支持 40Pin 的 GPIO、I2C、SPI、UART、PWM，但使用的是桌面上的 **wiringOP APP**，测试方法见 [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)。

## 常见问题

| 现象 | 处理方式 |
| --- | --- |
| `gpio: command not found` | 确认使用的是官方 Linux 镜像；按上文从 `next` 分支重新编译安装 wiringOP |
| 打开了 SPI/I2C/UART，`/dev` 下没有节点 | 确认在 `orangepi-config` 里按空格选中后执行了 `<Save>` 并重启 |
| `spidev_test` 收发数据不一致 | 没有短接 MOSI 与 MISO 时属正常；短接后仍不一致请检查杜邦线和引脚号 |
| `i2cdetect` 全是 `--` | 检查 SDA/SCL 是否接反、外设供电电压与共地；确认总线编号选择正确 |
| 串口回环无输出 | 确认 TX/RX 已短接、`/dev/ttyS7` 正确、已启用 UART |

## 下一步

- [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio)
- [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)
- [常用软件安装（Docker / OpenCV / Qt / ROS 等）](/docs/products/orangepi-4-pro/guide/software)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
