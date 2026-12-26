---
title: Orange Pi Win Plus 硬件规格
description: Orange Pi Win Plus的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi Win Plus 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi Win Plus 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 全志 A64 芯片，4 核 64 位 Cortex-A53 |
| GPU | Mali400MP2 GPU; Support OpenGL ES 2.0 and OpenVG1.1 |
| 内存 | 1GB/2GB DDR3 (与 GPU 共享） |
| 板载存储 | TF 卡（最大 32GB）/ 2MB Flash 存储器 / emmc(默认空贴) |
| 板载网络 | 100/1000M 以太网 RJ45 |
| 板载 wifi+蓝牙 | AP6212，IEEE802.11 b/g/n，BT4.2 |
| 视频输入 | 具有 CSI 接口的摄像头模块 |
| 音频输入 | MIC |
| 视频输出 | HDMI, mips LCD |
| 音频输出 | 3.5 mm 音频口和 HDMI |
| 电源 | DC 输入，USB OTG 供电，电池供电 |
| USB 2.0 端口 | 4 个 USB 2.0 HOST, 1 个 USB 2.0 OTG |
| Low-level peripherals | 40 pin 接头, 兼容树莓派 |
| GPIO(1x3)口 | UART, ground. |
| LED灯 | 电源指示灯和状态指示灯 |
| 按键 | 电源（SW2），复位键（SW4） |
| 支持的操作系统 | Android, Ubuntu, Debian 等操作系统,兼容树莓派. |
| 产品尺寸 | 93mm×60mm |
| 重量 | 79g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi Win Plus](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_Win_Plus)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-win-plus/guide/quick-start)或[Orange Pi Win Plus 概览](/docs/products/orangepi-win-plus/basics/overview)。
