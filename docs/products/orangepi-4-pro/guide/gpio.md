---
title: GPIO 与排针
description: Orange Pi 4 Pro 的 40Pin 引脚定义表、电气注意事项、用 orangepi-config 启用 SPI/I2C/UART/PWM 的方法与 5V 供电说明。
slug: gpio
sidebar_position: 16
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 4 Pro GPIO 与排针

Orange Pi 4 Pro 提供 **40Pin 功能扩展接口**，支持 GPIO、UART、I2C、SPI、PWM。40Pin 中共有 **28 个 GPIO**，**所有 GPIO 口电压均为 3.3V**。

:::warning
**不要套用其他型号或树莓派的引脚表**：不同型号的 40Pin 引脚排列和复用功能并不相同。接线前请核对本页引脚表、[官方引脚图](#官方引脚图)与开发板丝印。
:::

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-4-pro.webp')} alt="Orange Pi 4 Pro 40Pin 引脚图" width="720" />

> 图为香橙派官方引脚图（图中板卡版本为 V1.3.2）。不同硬件版本的引脚定义可能不同，接线前请与手上开发板丝印核对。

## 40Pin 引脚定义表

下表按官方引脚图（V1.3.2）整理，奇数列为排针左侧（1、3、5…39），偶数列为右侧（2、4、6…40）：

| 引脚 | 名称 / 功能 | 引脚 | 名称 / 功能 |
| --- | --- | --- | --- |
| 1 | 3.3V | 2 | 5V |
| 3 | PB3（TWI0_SDA） | 4 | GND |
| 5 | PB2（TWI0_SCK） | 6 | PL6（UART7_TX） |
| 7 | PI4（S_PWM0_2） | 8 | PL7（UART7_RX） |
| 9 | GND | 10 | PL8（UART8_TX） |
| 11 | PL9（UART8_RX） | 12 | GND |
| 13 | PL12 | 14 | PL5 |
| 15 | PK24 | 16 | PK25 |
| 17 | 3.3V | 18 | GND |
| 19 | PE2（TWI2_SDA / SPI3_MOSI） | 20 | PD23 |
| 21 | PE3（TWI3_SCK / SPI3_MISO） | 22 | PE12 |
| 23 | PE1（TWI2_SCK / SPI3_CLK） | 24 | PE4（SPI3_CS1 / TWI3_SDA） |
| 25 | GND | 26 | PB4（TWI1_SCK） |
| 27 | PB5（TWI1_SDA） | 28 | GND |
| 29 | PD0（PWM0_0） | 30 | PD5（PWM0_5） |
| 31 | PD1 | 32 | GND |
| 33 | PD2（PWM0_2） | 34 | PD6（PWM0_6） |
| 35 | PD3（PWM0_3） | 36 | PD7（PWM0_7） |
| 37 | PD4（PWM0_4） | 38 | PL13 |
| 39 | GND | 40 | GND |

:::note
**关于引脚编号的差异**：官方《Orange Pi 4 Pro 用户手册 v1.4》部分文字表格中的偶数引脚编号与官网引脚图存在不一致（例如 UART7、I2C1/I2C3、部分 PWM 的偶数引脚号）。本表以上面的官方引脚图为准；若你对照手册文字表格接线，请以**板面丝印 / 官方引脚图 / 万用表实测**为准，避免接错。
:::

## 接口能力与引脚对照

| 接口 | 设备节点 | 相关引脚 | 说明 |
| --- | --- | --- | --- |
| SPI3 | `/dev/spidev3.0` | MOSI 19、MISO 21、CLK 23、CS 24 | 默认关闭，需在 `orangepi-config` 中打开 |
| I2C0 | `/dev/i2c-0` | SDA 3、SCL 5 | 默认关闭，需打开 |
| I2C1 | `/dev/i2c-1` | SDA 27、SCL 26 | 默认关闭，需打开 |
| I2C2 | `/dev/i2c-2` | SDA 19、SCL 23 | 默认关闭，需打开 |
| I2C3 | `/dev/i2c-3` | SCL 21、SDA 24 | 默认关闭，需打开 |
| UART7 | `/dev/ttyS7` | TX 6、RX 8 | 默认关闭，需打开 |
| UART8 | `/dev/ttyS8` | TX 10、RX 11 | 扩展串口，引脚引出在 40Pin 上 |
| PWM（8 路） | `/sys/class/pwm/` | S_PWM0_2：7；PWM0_0：29；PWM0_2：33；PWM0_3：35；PWM0_4：37；PWM0_5：30；PWM0_6：34；PWM0_7：36 | 默认关闭，需打开 |

> GPIO 口的复用功能以引脚图标注为准；同一引脚在同一时间只能启用一种复用功能，例如开启 SPI3 后 19/21/23/24 引脚就不能同时作为 I2C2/I2C3 或普通 GPIO 使用。

## 启用 SPI / I2C / UART / PWM

Linux 镜像中 40Pin 上的 SPI、I2C、UART、PWM 默认都是关闭的，需要用 `orangepi-config` 打开对应功能并重启：

1. 运行配置工具（普通用户加 `sudo`）：

```bash
sudo orangepi-config
```

2. 依次选择 **System → Hardware**。
3. 用方向键定位到要开启的项目（如 SPI3、I2C、UART7、PWM 等），按 **空格** 选中。
4. 选择 `<Save>` 保存，再 `<Back>` 返回，最后选择 `<Reboot>` 重启系统使配置生效。

重启后可查看对应设备节点确认配置生效：

```bash
ls /dev/spidev*
ls /dev/i2c-*
ls /dev/ttyS*
```

具体测试方法（`spidev_test`、`i2cdetect`、串口回环、PWM sysfs 输出等）见[WiringOP 与 40Pin 外设测试](/docs/products/orangepi-4-pro/guide/wiringop)。

## 接线注意

- **电平**：GPIO 信号电平为 3.3V，不要把 5V 信号直接接到 GPIO；外接 5V 外设请使用电平转换模块。
- **电流**：GPIO 不能直接驱动大电流负载（电机、大功率继电器等），需要使用驱动模块或外置电源并共地。
- **断电接线**：接线、拔线或更换外设前先断开 Type-C 电源。
- **共地**：外接独立供电的外设时，必须与开发板共地。
- **板上电源引脚**：40Pin 上有 2 个 3.3V 引脚、1 个 5V 引脚和多个 GND 引脚，位置见上表。不同 I2C / SPI 外设需要的供电电压不同，按外设要求选择 3.3V 或 5V。

:::danger
**不要接错电源与地**：排针上的电源引脚与 5V 引脚位置请以官方引脚图和板面丝印为准。5V 与 GND 接反、或把 5V 接到信号引脚，可能立即损坏开发板或外设。
:::

## 使用 40Pin 的 5V 引脚供电

如需通过 40Pin 的 5V 引脚为开发板供电，必须使用 5V/3A 的电源适配器与对应线材，并确认红线接 5V、黑线接 GND，切勿接反。完整说明与风险提示见[使用 40 pin 接口 5V 引脚供电](/docs/products/orangepi-4-pro/guide/power-40pin-5v)。

## 下一步

- [WiringOP 与 40Pin 外设测试](/docs/products/orangepi-4-pro/guide/wiringop)
- [显示与视频输出](/docs/products/orangepi-4-pro/guide/display)（10.1 寸 MIPI LCD 同样在 `orangepi-config` 的 Hardware 中启用 `lcd`）
- [供电方式](/docs/products/orangepi-4-pro/guide/power)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
