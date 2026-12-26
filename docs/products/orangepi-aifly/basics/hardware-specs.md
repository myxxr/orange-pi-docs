---
title: Orange Pi AIFLY 硬件规格
description: Orange Pi AIFLY的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi AIFLY 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| SoC | 海思 Hi3403，四核 ARM Cortex-A55 @ 1.4GHz |
| MCU | 内置 32bit MCU @ 500MHz |
| 算力 | 10.4 TOPS @ INT8（双核异构 NPU，支持 INT8/FP16） |
| 典型功耗 | 5.2W（4K30 + 4TOPS 负载场景） |
| 内存 RAM | LPDDR4X，最大 8GB |
| SPI Flash | 128Mbit（与 eMMC 接口**二选一**） |
| eMMC 插槽 | 32 / 64 / 128 / 256GB（可选），eMMC 5.1 |
| SSD | M.2 2280 NVMe SSD，PCIe Gen2.0 x1 |
| TF 卡 | SDIO 接口 TF 卡 |
| 以太网 | 10/100/1000Mbps（PHY 芯片 RTL8211F，RGMII） |
| Wi-Fi / 蓝牙 | Wi-Fi 5.0 + BT 5.0 |
| HDMI | HDMI 2.0 ×1 |
| MIPI DSI | 4-Lane ×1 |
| MIPI CSI | CSI 2-Lane ×1（**15Pin 座子**）+ 4-Lane ×1（**22Pin / 30Pin 兼容座子**） |
| USB | USB 3.0 HOST ×1、USB 2.0 HOST ×1 |
| 音频 | 3.5mm 耳机孔（音频输入/输出） |
| 40Pin 扩展 | GPIO、UART、I2C、SPI、PWM、**ADC**、**PCM** |
| RTC | 2Pin 纽扣电池接口 |
| 供电输入 | Type-C **5V** |
| 支持的操作系统 | Ubuntu 22、OpenHarmony 6.1 LTS |

:::note
**SPI Flash 与 eMMC 接口二选一**：参数页注明 `128Mbit（SPI Flash/eMMC 接口二选一）`。若选用 eMMC 扩展模块，需按官方说明确认板载贴装配置。
:::

:::note
**摄像头连接器间距与针数不同**：AIFLY 一路 CSI 是 **15Pin** 座子，另一路是 **22Pin/30Pin 兼容**座子，支持 2-Lane 与 4-Lane。接入树莓派 15Pin 摄像头或专用 4-Lane 摄像头前请核对线序与排线类型，切勿硬插。
:::
