---
title: Orange Pi 5 Ultra 硬件规格
description: Orange Pi 5 Ultra的处理器、内存、存储、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 5 Ultra 硬件规格

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | Rockchip RK3588(8nm LP 制程) |
| CPU | 8 核 64 位:4×Cortex-A76(2.4GHz)+ 4×Cortex-A55(1.8GHz)及独立 NEON 协处理器 |
| GPU | Arm Mali-G610,兼容 OpenGL ES 1.1/2.0/3.2、OpenCL 2.2、Vulkan 1.2 |
| NPU | 最高 6 TOPS,支持 INT4/INT8/INT16/FP16 混合运算 |
| 电源管理 | RK806-1 |
| 内存 | 4GB / 8GB / 16GB LPDDR5 |
| 存储 | eMMC 插座或板载 eMMC(二选一,32/64/128/256GB);QSPI NOR 16MB;MicroSD(TF)卡槽;M.2 M-KEY(NVMe SSD,PCIe 3.0 4-Lane;官方详情页亦提到 SATA SSD) |
| USB | USB 3.0 ×2;USB 2.0 ×2 |
| 视频输出 | HDMI 2.1,最高 8K@60fps;1× MIPI DSI TX 4-Lane |
| 视频输入 | HDMI 2.0 输入,最高 4K@60fps |
| 摄像头 | 2× MIPI CSI 4-Lane;1× MIPI D-PHY RX 4-Lane |
| 音频 | ES8388;3.5mm 耳机孔音频输入/输出;板载 MIC;HDMI 2.1 eARC |
| 以太网 | 1× PCIe 2.5G 以太网口(RTL8125BG) |
| 无线 | 板载 Wi-Fi 6E + BT 5.3/BLE(AP6611,WiFi SDIO3.0,BT UART/PCM) |
| 40Pin 扩展口 | 2.54mm 双排 40Pin,支持 DC 5V/3.3V 输出;可配置 UART、PWM、I2C、SPI、CAN、GPIO |
| 按键 | 1×MaskROM、1×开关机键 |
| 供电 | Type-C 5V@5A(手册也写 5V/4A 或 5V/5A) |
| 指示灯 | RGB 三色侧发光 LED(红灯上电常亮,绿灯/蓝灯内核启动后闪烁) |
| 风扇 / RTC | 5V 风扇接口(2Pin 1.25mm);RTC 3V 接口(2Pin 1.25mm) |
| 调试串口 | 调试 UART 包含在 40Pin 扩展口内(波特率 1500000) |
| 支持系统 | Orange Pi OS(Droid/Arch/OH)、Ubuntu、Debian、Android 13 |
| 尺寸 / 重量 | 89mm × 57mm × 1.6mm / 60.5g |

:::note
**无线连接**:板载 Wi-Fi 6E + BT 5.3/BLE 模块,无需外接无线模块。
:::

:::warning
**供电**:仅支持 Type-C 5V@5A 供电(手册也写 5V/4A 或 5V/5A),供电口不支持 PD 协商。请使用足功率 5V 电源,不要使用高于 5V 的适配器或电脑 USB 口供电。
:::

下一步建议查看[快速上手](/docs/products/orangepi-5-ultra/guide/quick-start)或[镜像烧录](/docs/products/orangepi-5-ultra/guide/flashing)。
