---
title: Orange Pi AIpro（20T） 硬件规格
description: Orange Pi AIpro（20T）的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi AIpro（20T） 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 4 核 64 位处理器 + AI 处理器：1× DaVinci V300 AI Core（1.224GHz）+ 4× TAISHAN V200M（1.6GHz） |
| AI 算力 | 20 TOPS |
| 内存 | LPDDR4X 12GB / 24GB（可选），速率 4266Mbps |
| 存储 | 支持 eMMC 模块（32/64/256GB）；SATA / NVMe SSD（M.2 2280）；SPI Flash 32MB；TF 卡槽 |
| Wi-Fi + 蓝牙 | Wi-Fi 5 双频 + BT 4.2、BLE |
| 以太网 | 双 2.5G 以太网口 |
| 显示输出 | 2× HDMI TX 2.0（最大 4K@60fps）；1× MIPI DSI 4-Lane |
| 摄像头 | 2× MIPI CSI 4-Lane 摄像头接口 |
| USB | 3× USB 3.0 HOST；1× USB Type-C 3.0 HOST（Device 兼容 USB2.0）；1× Type-C 串口打印 |
| 音频 | 3.5mm 耳机孔（音频输入/输出） |
| 按键 | 1× 开机键、1× RESET 键、1× 启动拨动键、1× BOOT 键 |
| 40Pin 扩展口 | GPIO、UART、I2C、SPI、PWM |
| 风扇 / RTC | 风扇接口 ×1；预留 2Pin 电池接口 |
| 电源 | Type-C PD 20V IN，标准 65W |
| 支持的操作系统 | Ubuntu、openEuler、OpenHarmony（需对应固件） |
| 尺寸 / 重量 | 115.23mm × 83.26mm × 1.6mm / 120.5g |

:::warning
**供电为 20V PD-65W**：请使用支持 20V 档位的 65W PD 电源适配器，不要使用普通 5V 电源。
:::

:::warning
**OpenHarmony 与 NVMe Linux 固件冲突**：默认 Firmware 不支持 OpenHarmony 启动；刷入 OpenHarmony 专用 NPU 固件后会导致 Linux 使用 NVMe 启动异常。切换前请仔细阅读下文[镜像烧录](/docs/products/orangepi-aipro-20t/guide/flashing)与[固件与 OpenHarmony](/docs/products/orangepi-aipro-20t/guide/firmware-openharmony)。
:::
