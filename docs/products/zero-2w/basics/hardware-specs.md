---
title: Orange Pi Zero 2W 硬件规格
description: Orange Pi Zero 2W(全志 H618)的处理器、内存、存储、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi Zero 2W 硬件规格

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | 全志 H618 |
| CPU | 4 核 Cortex-A53,1.5GHz |
| GPU | Mali G31 MP2,支持 OpenGL ES 1.0/2.0/3.2、OpenCL 2.0、Vulkan 1.1 |
| 内存 | 1GB / 1.5GB / 2GB / 4GB LPDDR4 |
| 板载存储 | 16MB SPI Flash;MicroSD(TF)卡槽 |
| 无线 | Wi-Fi 5(2.4G/5G 双频)+ 蓝牙 5.0(BLE) |
| 显示 | 1× Mini HDMI TX 2.0,最高 4K@60fps |
| 音频 | Mini HDMI 输出;可通过 24Pin 扩展板输出音频 |
| USB | Type-C USB 2.0 ×2(板上两个 Type-C 均可供电) |
| 40Pin 扩展口 | GPIO、UART、I2C、SPI、PWM(排针默认未焊接) |
| 24Pin 扩展口 | USB 2.0 ×2、100M 以太网、红外接收、音频输出、TV-OUT、电源按键、用户自定义按键×2(配合 24Pin 扩展板) |
| 按键 | 电源按键、用户自定义按键×2(通过 24Pin 扩展板) |
| 供电 | Type-C 5V/2A(5V/3A 亦可) |
| 指示灯 | 红灯(上电常亮,硬件控制)、绿灯(软件控制,内核启动后闪烁) |
| 支持系统 | Android 12 TV、Debian 11/12、Ubuntu 20.04/22.04、Orange Pi OS(Arch) |
| 尺寸 / 重量 | 30mm × 65mm × 1.2mm / 12.5g |

:::note
**没有板载网口**:Zero 2W 本身没有 RJ45 网口,需要 100M 以太网时通过 24Pin 扩展板引出;板载 Wi-Fi 5 可直接联网。
:::

:::warning
**供电**:使用 Type-C 5V/2A(5V/3A 亦可)电源,不要使用高于 5V 的电源;两个 Type-C 接口都可以供电。
:::

下一步建议查看[快速上手](/docs/products/zero-2w/guide/quick-start)或[镜像烧录](/docs/products/zero-2w/guide/flashing)。
