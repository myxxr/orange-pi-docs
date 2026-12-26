---
title: Orange Pi RV2 硬件规格
description: Orange Pi RV2的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi RV2 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 处理器 | Ky X1 8 核 RISC-V AI CPU，2 TOPS AI 算力 |
| 内存 | LPDDR4X 2GB / 4GB / 8GB 可选 |
| 存储 | eMMC 模块（可选 16/32/64/128GB）；SPI Flash 128Mb（默认贴）、256Mb 可选；2× M.2 M-Key 插槽（PCIe 2.0 2-Lane NVMe SSD）；TF 卡槽（SDIO 3.0） |
| Wi-Fi + 蓝牙 | 二合一模块 AP6256，Wi-Fi 5（5.0）+ BT 5.0、BLE |
| 以太网 | 2× 千兆以太网，PHY 芯片 YT8531C-CA |
| 显示 | 支持双屏异显，最高 1920×1440@60fps；1× HDMI 2.0；1× 4-Lane MIPI DSI |
| 摄像头 | 2× 4-Lane MIPI CSI 摄像头接口 |
| USB | 1× USB2.0 HOST 或 DEVICE；3× USB3.0 HOST；1× USB2.0 HOST（4Pin 排针接口） |
| 音频 | 3.5mm 耳机孔（音频输入/输出）；HDMI 音频输出 |
| 按键 | 1× BOOT、1× RESET、1× PWR ON |
| RTC | 2Pin 备用电池接口（间距 1.25mm） |
| 26Pin 扩展口 | GPIO、UART、I2C、SPI、PWM 等 |
| 调试串口 | 3Pin 调试串口，3.3V 电平（波特率 115200） |
| 电源排针输出 | 2Pin 排针，最大 5V/1A 输出（如接风扇） |
| 主电源 | Type-C 5V/5A DC IN（手册启动章节写 5V/4A 或 5V/5A） |
| 支持的操作系统 | Ubuntu 24.04、OpenHarmony 5.0 |
| PCB 尺寸 | 89mm × 56mm × 1.6mm |

:::note
**TF 卡启动优先级高于 eMMC**：官方手册明确指出，只要插入的 TF 卡中有系统，开机默认启动 TF 卡中的系统，而不会启动 eMMC 中的系统。想让 eMMC 独立启动时请先取出 TF 卡。
:::

:::warning
**固定 5V 供电，不支持 PD**：Type-C 电源口只按 5V 输入，不协商 PD 升压。请使用 5V/4A 或 5V/5A（推荐 5V/5A）适配器，不要接高于 5V 的电压。
:::
