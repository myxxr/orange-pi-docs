---
title: Orange Pi 5 Pro 硬件规格
description: Orange Pi 5 Pro(RK3588S)的处理器、内存、存储、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 5 Pro 硬件规格

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | Rockchip RK3588S(8nm LP 制程) |
| CPU | 8 核 64 位:4×Cortex-A76(最高 2.4GHz)+ 4×Cortex-A55(1.8GHz) |
| GPU | Arm Mali-G610,支持 OpenGL ES 1.1/2.0/3.2、OpenCL 2.2、Vulkan 1.2 |
| NPU | 最高 6 TOPS,支持 INT4/INT8/INT16 混合运算 |
| 电源管理 | RK806-1 |
| 内存 | 4GB / 8GB / 16GB LPDDR5 |
| 存储 | eMMC 插座(支持 eMMC 模块)或板载 SPI Flash(默认空贴),二者二选一;MicroSD(TF)卡槽;M.2 M-KEY 插槽(NVMe SSD 或 SATA SSD) |
| USB | USB 3.1 Gen1 ×1;USB 2.0 ×1;USB HUB 扩展 USB 2.0 ×2(Type-A)+ USB 2.0 ×2 排针扩展 |
| 视频输出 | HDMI 2.1 最高 8K@60Hz;HDMI 2.0 最高 4K@60Hz;MIPI DSI 4-Lane 最高 4K@60Hz |
| 摄像头 | 2× MIPI CSI 4-Lane |
| 音频 | ES8388;3.5mm 耳机孔音频输入/输出;板载 MIC;HDMI 2.1 eARC |
| 以太网 | 10/100/1000Mbps,支持 PoE+(需要 PoE+ HAT) |
| 无线 | 板载 Wi-Fi 5 + BT 5.0/BLE(AP6256) |
| 40Pin 扩展口 | 双排 2.54mm 40Pin,支持 DC 5V 与 3.3V 电源输出;可配置 UART、PWM、I2C、SPI、CAN、GPIO |
| 按键 | 1×MaskROM、1×RESET、1×POWER |
| 供电 | Type-C 5V@5A |
| 指示灯 | RGB 三色 LED(红灯上电常亮,绿灯/蓝灯内核启动后闪烁) |
| 风扇 / RTC | 5V 风扇接口(2Pin 1.25mm);RTC 3V 接口(2Pin 1.25mm) |
| 调试串口 | 调试 UART 包含在 40Pin 扩展口内(波特率 1500000) |
| 支持系统 | Orange Pi OS(Droid/Arch/OH)、Ubuntu、Debian、Android 12 |
| 尺寸 / 重量 | 89mm × 56mm × 1.6mm / 62g |

:::note
**无线连接**:板载 Wi-Fi 5 + BT 5.0/BLE 模块,无需额外购买无线模块。千兆网口支持 PoE+ 供电,但需要配合 PoE+ HAT 才能使用。
:::

:::warning
**供电**:仅支持 Type-C 5V@5A 供电,供电口不支持 PD 协商。请使用足功率的 5V 电源,不要使用高于 5V 的适配器或电脑 USB 口供电。
:::

下一步建议查看[快速上手](/docs/products/orangepi-5-pro/guide/quick-start)或[镜像烧录](/docs/products/orangepi-5-pro/guide/flashing)。
