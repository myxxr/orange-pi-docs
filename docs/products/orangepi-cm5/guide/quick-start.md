---
title: 快速上手
description: Orange Pi CM5 配件准备、镜像烧录、首次启动与登录步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi CM5 快速上手

本页按《Orange Pi CM5 Base 底板 + 核心板 用户手册 v1.3》整理 CM5 的上手流程。完整参数见[硬件规格](/docs/products/orangepi-cm5/basics/hardware-specs)。

## 准备配件

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 最小 16GB(推荐 32GB 及以上)、Class 10 及以上的高速卡(手册推荐闪迪卡) |
| TF 卡读卡器 | 用于将镜像烧录到 TF 卡 |
| 显示器与线材 | HDMI 显示器 + HDMI 线;接 4K/8K 显示器时请确认线材支持对应规格 |
| USB 公对公数据线 | 用于烧录镜像与 ADB 调试 |
| 电源适配器 | Type-C **5V@4A 或 5V@5A**,不支持 PD 协商 |
| USB 键鼠 | 标准 USB 接口鼠标与键盘 |
| 摄像头(可选) | USB 摄像头或 MIPI CSI 摄像头 |
| 红外遥控器(可选) | 仅保证 Orange Pi 配套遥控器可用 |
| 散热风扇(可选) | 5V 2Pin 1.25mm 接口,支持 PWM 调速 |
| USB 转 TTL(可选) | 3.3V 电平,推荐 CH340,需支持 **1500000** 波特率 |

:::warning
**只使用 5V 电源**:Type-C 电源口不支持 PD 协商,不要接入输出电压高于 5V 的适配器,会烧坏开发板;也不要用电脑 USB 口给开发板供电。启动不稳定或反复重启时,优先更换足功率 5V 电源与品质良好的 Type-C 线。
:::

## 下载镜像

到官网 [Orange Pi CM5 产品页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-CM5.html)「服务与支持 / 资料下载」获取对应镜像与官方工具。支持的系统包括 Orange Pi OS、Android 12.1 / 13、OpenWRT、Debian 11 / 12、Ubuntu 20.04 / 22.04 等。**镜像必须与 CM5 匹配**。

## 烧录镜像

CM5 支持 TF 卡与板载 eMMC 两种启动介质:

- **TF 卡**:Windows 可用 balenaEtcher 或 RKDevTool;Ubuntu 可用 balenaEtcher 或 `dd`。
- **板载 eMMC**:Windows 使用 RKDevTool;Ubuntu 使用 `dd` 命令或按手册操作。
- **Android 镜像**:使用 RKDevTool 烧录到 TF 卡或 eMMC。

完整步骤与注意事项见[镜像烧录](/docs/products/orangepi-cm5/guide/flashing)。

:::warning
烧录会清空目标介质。使用 RKDevTool 或 `dd` 前务必确认设备节点与盘符,避免误写电脑硬盘。
:::

## 首次启动

1. 核心板 eMMC 中预装有镜像,可直接启动;也可以把烧好镜像的 TF 卡插入底板 TF 卡槽。
2. 用 HDMI 线连接显示器。
3. 接上 USB 鼠标与键盘。
4. 接入 5V/4A 或 5V/5A 的 Type-C 电源适配器并上电。
5. 等待系统启动,显示器出现启动画面后按提示进入系统。

## 默认账号

官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

系统默认自动登录终端,默认用户为 `orangepi`。首次登录后请立即用 `passwd` 修改默认密码。

## 指示灯状态

底板上有一个红色电源指示灯(PWR)和三个绿色网口指示灯:

- **红灯**:上电即常亮,由硬件控制,软件无法关闭,可用于确认电源已正常开启。
- **绿灯**:分别对应千兆网口与两个 2.5G 网口,网口 Link 时亮,有数据传输时闪烁。

## 调试串口

底板提供 3Pin 调试串口,波特率 **1500000**。使用 3.3V USB 转 TTL 模块(推荐 CH340),按 GND→GND、RX→TX、TX→RX 连接。详见[调试串口](/docs/products/orangepi-cm5/guide/serial-console)。

## 下一步

- [镜像烧录](/docs/products/orangepi-cm5/guide/flashing)
- [调试串口](/docs/products/orangepi-cm5/guide/serial-console)
- [网络配置](/docs/products/orangepi-cm5/guide/network)
- [GPIO 与扩展接口](/docs/products/orangepi-cm5/guide/gpio)
- [供电方式](/docs/products/orangepi-cm5/guide/power)
- [Orange Pi CM5 硬件规格](/docs/products/orangepi-cm5/basics/hardware-specs)
