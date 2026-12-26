---
title: Orange Pi 3B 硬件规格
description: Orange Pi 3B(RK3566)的处理器、内存、存储、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 3B 硬件规格

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | Rockchip RK3566(22nm 制程) |
| CPU | 4 核 64 位 Cortex-A55,主频最高 1.8GHz |
| GPU | ARM Mali-G52 2EE,支持 OpenGL ES 1.1/2.0/3.2、OpenCL 2.0、Vulkan 1.1,内置 2D 加速 |
| NPU | 集成 RKNN NPU,0.8 TOPS@INT8 |
| 视频编解码 | 解码 4K@60fps H.265/H.264/VP9;编码 1080P@100fps H.265、1080P@60fps H.264 |
| 电源管理 | Rockchip RK809-5 |
| 内存 | 2GB / 4GB / 8GB LPDDR4/4x |
| 存储 | eMMC 模块(16/32/64/128/256GB);SPI Flash 16MB/32MB;M.2 M-KEY(可选,SATA3 或 PCIe 2.0 NVMe SSD);MicroSD(TF)卡槽 |
| 无线 | Wi-Fi 5 + 蓝牙 5.0,BLE |
| 以太网 | 10/100/1000Mbps(板载 PHY:YT8531C) |
| 显示 | 1× HDMI 2.0,最高 4K@60fps;1× MIPI DSI 2-Lane;1× eDP 1.3,最高 2560×1600@60fps |
| 摄像头 | 1× MIPI CSI 2-Lane |
| USB | 1× USB 2.0(Device/HOST);1× USB 3.0 HOST;2× USB 2.0 HOST |
| 音频 | 3.5mm 耳机孔音频输入/输出 |
| 按键 | 1×MaskROM、1×RESET、1×POWER |
| 风扇 / RTC | 5V 风扇接口(2Pin 1.25mm);RTC 备用电池接口(2Pin 1.25mm) |
| 40Pin 扩展口 | 支持 GPIO、UART、I2C、SPI、PWM |
| 调试串口 | 3Pin 调试串口(波特率 1500000) |
| 指示灯 | 红灯上电常亮;绿灯内核启动后闪烁;PCIe 指示灯有数据传输时闪烁 |
| 供电 | Type-C 5V/3A(不支持 PD 协商) |
| 支持系统 | Android 11、Ubuntu 20.04/22.04、Debian 11/12、OpenHarmony 4.0 Beta1、Orange Pi OS(Arch/OH)等 |
| 尺寸 | 85mm × 56mm |

:::warning
**供电**:使用 Type-C 5V/3A 电源,建议使用足功率电源。供电不足会导致启动失败、反复重启。
:::

下一步建议查看[快速上手](/docs/products/orangepi-3b/guide/quick-start)或[镜像烧录](/docs/products/orangepi-3b/guide/flashing)。
