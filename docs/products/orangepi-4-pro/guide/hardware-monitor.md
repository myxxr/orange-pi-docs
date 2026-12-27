---
title: 板载 LED、温度传感器与系统信息
description: 控制 Orange Pi 4 Pro 板载状态 LED、读取 A733 五个温度传感器、查看芯片 chipid、测试硬件看门狗以及开关机与重启的方法。
slug: hardware-monitor
sidebar_position: 26
---

# 板载 LED、温度传感器与系统信息

本页汇总 Orange Pi 4 Pro 的几个常用板级功能：状态 LED、温度传感器、芯片唯一 ID、硬件看门狗，以及开关机按键的使用。内容整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.5、3.14、3.19、3.20、3.39 节。

## 板载 LED

开发板上有两个 LED 灯：一个红灯、一个绿灯。

- **红灯**：只要开发板接通电源就常亮，由硬件控制，软件无法关闭。
- **绿灯**：内核启动后会一直闪烁，由软件控制；**绿灯闪烁一般说明系统已正常启动**，只亮红灯或两灯都不亮说明系统未正常启动。

绿灯的亮灭/闪烁方式可以在 root 用户下修改（LED 控制目录为 `/sys/class/leds/status_led`）：

```bash
cd /sys/class/leds/status_led
echo none > trigger         # 停止闪烁
echo default-on > trigger   # 常亮
echo heartbeat > trigger    # 心跳闪烁
```

## 温度传感器

A733 共有 **5 个温度传感器**，分别对应 CPU 小核、CPU 大核、GPU、NPU 和 DDR。读取到的数值单位是毫摄氏度，**除以 1000 才是摄氏度**（例如 `54925` 表示约 54.9℃）。

| 传感器 | 类型名（`type`） | 节点 | 对应部件 |
| --- | --- | --- | --- |
| sensor0 | `cpul_thermal_zone` | `/sys/class/thermal/thermal_zone0/` | CPU 小核（A55） |
| sensor1 | `cpub_thermal_zone` | `/sys/class/thermal/thermal_zone1/` | CPU 大核（A76） |
| sensor2 | `gpu_thermal_zone` | `/sys/class/thermal/thermal_zone4/` | GPU |
| sensor3 | `npu_thermal_zone` | `/sys/class/thermal/thermal_zone5/` | NPU |
| sensor4 | `ddr_thermal_zone` | `/sys/class/thermal/thermal_zone6/` | DDR |

查看类型与温度的示例：

```bash
cat /sys/class/thermal/thermal_zone0/type
# cpul_thermal_zone
cat /sys/class/thermal/thermal_zone0/temp
# 54925

cat /sys/class/thermal/thermal_zone1/type   # cpub_thermal_zone
cat /sys/class/thermal/thermal_zone4/type   # gpu_thermal_zone
cat /sys/class/thermal/thermal_zone5/type   # npu_thermal_zone
cat /sys/class/thermal/thermal_zone6/type   # ddr_thermal_zone
```

一行命令查看 CPU 大核温度（℃）：

```bash
awk '{printf "%.1f°C\n", $1/1000}' /sys/class/thermal/thermal_zone1/temp
```

## 查看 A733 芯片 chipid

每颗 A733 芯片的 chipid 都是唯一的，可以用它区分多块开发板：

```bash
cat /sys/class/sunxi_info/sys_info | grep sunxi_serial
# sunxi_serial : 147d208d0161172000007c0000000000
```

## 硬件看门狗

官方 Linux 镜像预装了 `watchdog_test` 测试程序（驱动名 `sunxi-wdt`）。运行后如果在设定时间内没有「喂狗」，系统会重启：

```bash
sudo watchdog_test 10
```

- 参数 `10` 表示看门狗的计数时间（秒），这段时间内没有喂狗系统就会重启。
- 按键盘上**除 ESC 以外的任意键**即可喂狗，每次喂狗程序会打印一行 `keep alive`。
- 测试正常时能看到 `open success`、`identity is sunxi-wdt` 和持续的 `keep alive` 输出；按 `ESC` 退出测试。

## 开关机与重启

- **命令关机**（推荐）：先正常关闭系统再断电，避免文件系统数据丢失。

```bash
sudo poweroff
```

- **命令重启**：

```bash
sudo reboot
```

- **开关键（PWRON）**：短按开发板上的开关机按键关机；关机后**长按**开关键开机。
- 不要直接拔掉 Type-C 电源来关机，运行中直接断电可能导致文件系统数据损坏。

:::warning
运行中直接拔电可能造成系统文件损坏；长期挂载的存储设备（eMMC / NVMe / TF 卡）也可能出现文件系统错误。尽量使用 `poweroff` 或短按开关键关机后再断电。
:::

## 下一步

- [供电方式](/docs/products/orangepi-4-pro/guide/power)
- [系统备份与根分区扩容](/docs/products/orangepi-4-pro/guide/system-backup)
- [Linux 下 ADB 调试](/docs/products/orangepi-4-pro/guide/adb)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
