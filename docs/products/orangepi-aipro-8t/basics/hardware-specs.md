---
title: Orange Pi AIpro（8T） 硬件规格
description: Orange Pi AIpro（8T）的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi AIpro（8T） 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 4 核 64 位处理器 + AI 处理器（昇腾方案） |
| GPU | 集成图形处理器 |
| AI 算力 | 8 TOPS |
| 内存 | LPDDR4X 8GB / 16GB（可选），速率 3200Mbps |
| 存储 | SPI Flash 32MB；M.2 2280 接口支持 SATA / NVMe SSD；eMMC 插槽（32/64/128/256GB 可选，eMMC5.1 HS400）；TF 卡槽 |
| Wi-Fi + 蓝牙 | Wi-Fi 5 双频（2.4G / 5G）+ BT4.2 / BLE |
| 以太网 | 10/100/1000Mbps 千兆以太网 |
| 显示输出 | 2× HDMI 2.0 Type-A TX（4K@60fps）；1× 2-Lane MIPI DSI（FPC 连接器） |
| 摄像头 | 2× 2-Lane MIPI CSI 摄像头接口，兼容树莓派摄像头 |
| USB | USB 3.0 HOST ×2；USB Type-C 3.0 HOST ×1；Micro USB ×1（调试串口打印功能） |
| 音频 | 3.5mm 耳机孔（音频输入/输出） |
| 按键 | 1× 关机键、1× RESET 键、2× 启动方式拨动键（BOOT1/BOOT2）、1× 烧录按键 |
| 40Pin 扩展口 | GPIO、UART、I2C、SPI、PWM |
| 风扇接口 | 风扇接口 ×1 |
| 电池接口 | 2Pin、2.54mm 间距，用于接 3 串电池，支持快充 |
| 电源 | Type-C PD 20V IN，标准 65W |
| 支持的操作系统 | Ubuntu、openEuler（手册亦介绍 OpenHarmony 相关生态，具体以官网镜像为准） |
| 尺寸 / 重量 | 107mm × 68mm / 82g |

:::warning
**供电为 20V PD-65W**：Orange Pi AIpro 8T 使用 Type-C PD 20V 电源（标准 65W），不要拿普通 5V 手机充电器或电脑 USB 口供电，否则可能无法启动或工作异常。
:::

:::note
**调试串口二选一**：`uart0` 同时接到 40Pin 的 8/10 号引脚和板载 CH343P 芯片引出的 Micro USB 口，官方手册要求两种方式**只选一种，不要同时使用**。
:::
