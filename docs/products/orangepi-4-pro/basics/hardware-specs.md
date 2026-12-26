---
title: Orange Pi 4 Pro 硬件规格
description: Orange Pi 4 Pro 的处理器、内存、存储、无线、网络、显示、摄像头、USB、音频与扩展接口完整参数表，选型和接线前先核对这里。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 4 Pro 硬件规格

这份参数表用于选型评估和接线前的核对。接线涉及的电压、接口类型请以本页为准，不要凭其他型号的印象操作。

## 硬件特性

| 项目 | 规格 |
| --- | --- |
| 处理器 | A733，2 个 Cortex-A76 核心 + 6 个 Cortex-A55 核心，最高主频 2.0GHz |
| 协处理器 | RISC-V E902 协处理器（200MHz） |
| GPU | Imagination BXM-4-64 |
| NPU | 3 TOPS |
| 内存 | 最高支持 16GB LPDDR5 |
| eMMC | eMMC module 可选：16GB / 32GB / 64GB / 128GB 可选 |
| SPI Flash | 128Mb（默认贴）、256Mb 可选 |
| M.2 插槽 | M.2 M-KEY Socket：PCIe 3.0 NVMe SSD |
| TF 卡 | uSD card slot，最高支持 128GB uSD card |
| Wi-Fi + 蓝牙 | Wi-Fi + 蓝牙二合一模块，Wi-Fi 6 + BT 5.4，BLE |
| 以太网 | 千兆以太网（板载 PHY 芯片：YT8531CA），支持 PoE 供电 |
| 显示 | 1x HDMI TX 2.0 interface up to 4K@60fps；1x 4-lane MIPI-DSI |
| 摄像头 | 1x 2-lane MIPI-CSI camera interface；1x 4-lane MIPI-CSI camera interface |
| USB | 1x USB Type-A 3.0；3x USB Type-A 2.0 HOST |
| 音频 | 3.5mm 耳机插孔（支持音频输入/输出），单扬声器，单麦克风 |
| 按键 | 1*BOOT，1*RESET，1*PWRON |
| 40Pin | 40Pin 功能扩展接口，支持 GPIO、UART、I2C、SPI、PWM |
| DEBUG | 3Pin 调试串口 |
| 电源 | Type-C 5V 3A DC IN |
| 支持的 OS | Ubuntu、Debian、Android13 等 |

## 视频编解码能力

| 方向 | 规格 |
| --- | --- |
| 解码 | 最高 8K@24fps H.265 / VP9 / AVS2 |
| 编码 | 最高 4K@30fps H.265 / H.264 |

## 外观规格

| 项目 | 规格 |
| --- | --- |
| PCB 尺寸 | 89mm * 56mm |
| 重量 | 58g |

:::note
**适用型号**：以上参数仅适用于 Orange Pi 4 Pro（全志 A733）。Orange Pi 5 / 5 Plus 为 RK3588S，3B / 3B Plus 为 RK3566，Zero 3 为全志 H618，参数不可混用。
:::

:::warning
电源输入为 Type-C 5V 3A DC IN，且不支持 PD 协商，只接受固定 5V。使用输出电压大于 5V 的适配器会烧坏开发板。
:::

下一步建议查看[开发板视图与接口位置](/docs/products/orangepi-4-pro/basics/board-layout)确认各接口在开发板上的实际位置。
