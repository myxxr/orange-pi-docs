---
title: Orange Pi 4A 硬件规格
description: Orange Pi 4A的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 4A 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi 4A 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 处理器 | T527 ，8核ARM CortexTM-A55@1.8GHz; HIFI4 Audio DSP@600MHz; RISC-V@200MHz; GPU：G57 MC1; VPU： H.265 4K@60fps解码，H.264 4K@60fps解码，H.264 4K@25fps编码; NPU：2TOPS |
| 内存 | LPDDR4/4X:2GB/4GB可选 |
| 存储 | eMMC module可选：16GB/32GB/64GB/128GB可选; SPI Flash：128Mb（默认贴） 、256Mb可选; M.2 M-KEY Socket：PCIe2.0 NVMe SSD; uSD card slot：supports up to 128GB uSD card |
| Wi-Fi+蓝牙 | Wi-Fi+蓝牙二合一模块; Wi-Fi5.0+BT 5.0，BLE |
| 以太网 | 10/100/1000Mbps以太网 |
| 显示 | 1x HDMI TX 2.0 interface up to 4K@60fps; 1x 4-lane MIPI-DSI; 1x eDP1.3 |
| 摄像头 | 1x 2-lane MIPI-CSI camera interface; 1x 4-lane MIPI-CSI camera interface |
| USB | 1xUSB Type-A 2.0; 3xUSB Type-A 2.0 HOS T; 1xUSB 2.0 HOST 预留供客户扩展 |
| ADC | 预留4Pin接口，可接入2路ADC，最大输入1.8V |
| 音频 | 3.5mm耳机孔音频输入/输出 |
| 按键 | 1* BOOT，1*RESET，1 *PWR ON |
| RTC | 2Pin备用电池接口（Pitch=1.27mm） |
| 40Pin | 40Pin功能扩展接口，支持以下接口类型：; GPIO、UART、I2C、SPI、PWM |
| DEBUG | 3Pin 调试串口 |
| 电源 | Type-C 5V 5A DCIN |
| 支持的OS | Ubuntu、Debian、Android13等 |
| PCB | 89mm*56mm*1.6mm |
| 重量 | 52g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi 4A](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_4A)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-4a/guide/quick-start)或[Orange Pi 4A 概览](/docs/products/orangepi-4a/basics/overview)。
