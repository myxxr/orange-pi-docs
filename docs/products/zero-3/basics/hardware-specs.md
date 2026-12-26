---
title: Orange Pi Zero 3 硬件规格
description: Orange Pi Zero 3(全志 H618)的处理器、内存、存储、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi Zero 3 硬件规格

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | 全志 H618 |
| CPU | 4 核 Cortex-A53,1.5GHz |
| GPU | Mali-G31 MP2,支持 OpenGL ES 1.0/2.0/3.2、OpenCL 2.0、Vulkan 1.1 |
| 内存 | 1GB / 1.5GB / 2GB / 4GB LPDDR4 |
| 板载存储 | MicroSD(TF)卡槽;16MB SPI Flash |
| 电源管理 | AXP313A |
| 无线 | Wi-Fi 5 + 蓝牙 5.0(AW859A) |
| 以太网 | 10/100/1000Mbps |
| 视频输出 | Micro HDMI 2.0a,最高 4K@60fps;TV-OUT(通过 13Pin 扩展板,CVBS) |
| 音频 | Micro HDMI 输出;3.5mm 音频口(通过 13Pin 扩展板,2 路输出 1 路输入) |
| USB | USB 2.0 ×3(其中 2 个通过 13Pin 扩展板引出) |
| 扩展口 | 26Pin(含 I2C×1、SPI×1、UART×1 及多个 GPIO);13Pin(USB 2.0 HOST×2、TV-OUT、LINE OUT、IR-RX、3 个 GPIO) |
| 调试串口 | 3Pin 调试串口(UART-TX、UART-RX、GND),波特率 115200 |
| 指示灯 / 红外 | 红/绿双灯(软件控制:U-Boot 阶段红灯亮,进入系统后绿灯闪烁);支持红外遥控(通过 13Pin 扩展板) |
| 供电 | Type-C 5V/2A(5V/3A 亦可) |
| 支持系统 | Android 12 TV、Debian 11/12、Ubuntu 20.04/22.04 |
| 尺寸 | 50mm × 55mm |

:::note
**13Pin 扩展板注意**:官方明确说明 Orange Pi Zero 3 的 13Pin 接口不支持麦克风功能,扩展板上的 MIC 在 Zero 3 上不可用。安装扩展板时注意方向,不要插反。
:::

:::warning
**供电**:使用 Type-C 5V/2A(5V/3A 亦可)电源,不要使用高于 5V 的电源,也不要仅依靠电脑 USB 口供电。
:::

:::note
**出厂 SPI Flash**:Zero 3 的 16MB SPI Flash 出厂自带微型 Linux 系统,所以未插 TF 卡时上电指示灯也会亮(U-Boot 阶段红灯亮,进入内核后绿灯闪烁),并不代表已从 TF 卡启动。
:::

下一步建议查看[快速上手](/docs/products/zero-3/guide/quick-start)或[镜像烧录](/docs/products/zero-3/guide/flashing)。
