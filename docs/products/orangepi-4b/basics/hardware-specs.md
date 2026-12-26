---
title: Orange Pi 4B 硬件规格
description: Orange Pi 4B的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 4B 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi 4B 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | Rockchip RK3399 (28 纳米 HKMG 制程）; 6 核 ARM® 64 位处理器，主频高达 2.0GHz; 基于 big.LITTLE 大小核架构:; 双核 Cortex-A72(大核)+四核 Cortex-A53(小核) |
| GPU | High-performance multi-core GPU Mali T864; OpenGL ES1.1/2.0/3.0/3.1; OpenVG1.1 OpenCL, DX11, AFBC |
| NPU | SPR2801S，采用 MPE 与 APiM 独特 AI 架构。典型算力 2.8Tops，拥有 9.3Tops/W 超高效能 |
| 内存 | 双通道 4GB LPDDR4 |
| 板载存储 | 16GB EMMC; TF 卡插槽 |
| 以太网 | 10/100/1000Mbps 以太网 ( Realtek RTL8211E ) |
| WIFI+蓝牙 | AP6256, IEEE 802.11 a/b/g/n/ac; BT5.0 |
| 视频输出 | HDMI 2.0 x 1( Type-A ), 支持 4K@60 帧输出; DP 1.2 x1 (DisplayPort) , 支持 4K@60 帧输出; 支持双通道 MIPI-DSI （每通道 4 线） |
| 视频输入 | MIPI-CSIx2 摄像头接口 (MIPI_RX0、MIPI_TX1/RX1) |
| 音频输出 | 3.5mm 耳机孔; HDMI2.0a |
| 音频输入 | 板载 MIC; 耳机录音 |
| 电源 | DC 5V/3A 或 DC 5V/4A; TYPE-C 5V/3A 或 TYPE-C 5V/4A |
| USB 端口 | USB2.0 HOST x 2; USB3.0 Type-C x 1 |
| Low-level peripherals | 40pin 排针(带有 I2Cx2、SPIx1/UART 以及 GPIOx8) |
| Mini-PCIE | 24pin mini-PCIE 接口 |
| RTC | 支持 RTC，板载备用电池接口 |
| 调试串口 | UART-TX,UART-RX,GND |
| LED灯 | 电源指示灯和状态指示灯 |
| 按键 | 复位键 x1、升级键 x1 |
| 支持的操作系统 | Android8.1、Ubuntu、Debian 等操作系统 |
| 产品尺寸 | 91mm×55.7mm |
| 重量 | 48g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi 4B](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_4B)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-4b/guide/quick-start)或[Orange Pi 4B 概览](/docs/products/orangepi-4b/basics/overview)。
