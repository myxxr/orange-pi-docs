---
title: Orange Pi Zero 2 硬件规格
description: Orange Pi Zero 2的处理器、内存、存储、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi Zero 2 硬件规格

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | 全志 H616 |
| CPU | 4 核 Cortex-A53,1.5GHz |
| GPU | Mali G31 MP2,支持 OpenGL ES 1.0/2.0/3.2、OpenCL 2.0 |
| 内存 | 512MB / 1GB DDR3(与 GPU 共享) |
| 板载存储 | MicroSD(TF)卡槽;2MB SPI Flash |
| 无线 | Wi-Fi 5(802.11 a/b/g/n/ac 双频)+ 蓝牙 5.0(859 芯片) |
| 以太网 | 10/100/1000Mbps |
| 视频输出 | Micro HDMI 2.0a,最高 4K@60fps;TV CVBS 输出(通过 13Pin 扩展板,PAL/NTSC) |
| 音频 | Micro HDMI 输出;3.5mm 音频口(通过 13Pin 扩展板) |
| USB | USB 2.0 ×3(其中 2 个通过 13Pin 扩展板) |
| 扩展口 | 26Pin(1×I2C、1×SPI、1×UART、多个 GPIO);13Pin(USB 2.0 HOST×2、TV-OUT、LINE OUT、IR-RX、3 个 GPIO) |
| 调试串口 | UART-TX、UART-RX、GND(波特率 115200) |
| 指示灯 | 绿灯、红灯(状态见下) |
| 红外 | 支持红外遥控(通过 13Pin 扩展板) |
| 供电 | Type-C 5V/2A(5V/3A 亦可) |
| 支持系统 | Android 10 TV、Ubuntu、Debian 等 |
| 尺寸 | 53mm × 60mm |

:::note
**13Pin 扩展板**:可扩展 USB 2.0 HOST×2、TV-OUT、LINE OUT 音频输出、IR-RX 红外;13Pin 扩展板上的 MIC 在 Zero 2 上不可用。
:::

:::warning
**供电**:使用 Type-C 5V/2A(5V/3A 亦可)电源,不要使用高于 5V 的电源。
:::

下一步建议查看[快速上手](/docs/products/zero-2/guide/quick-start)或[镜像烧录](/docs/products/zero-2/guide/flashing)。
