---
title: Orange Pi 2G-IoT 硬件规格
description: Orange Pi 2G-IoT的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 2G-IoT 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi 2G-IoT 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | RDA8810PL ARM Cortex-A5 32 位@up to 1.0 GHz |
| GPU | Vivante GC860 3D GPU |
| 内存 | 集成 256MB LPDDR2 SDRAM |
| 板载存储 | TF 卡/集成 500MB 8 位 1.8V 4K SLC Nand Flash |
| 板载网络 | RDA5991, WIFI+BT |
| 2G 模块 | 四频单卡，GSM/GPRS 专用加速器，SIM卡槽 |
| 摄像头 | MIPI CSI-2 Connector for camera sensor up to 2MP |
| 视频输入 | 具有 CSI 接口的摄像头模块 |
| 视频输出 | LCD |
| 音频输入 | 3.5 mm 音频接口、MIC |
| 音频输出 | 3.5 mm 音频接口、 FM、SPEAK（可选） |
| 电源 | USB OTG 供电，电池供电（可选） |
| USB 端口 | 1 个 USB 2.0 HOST, 1 个 USB 2.0 OTG |
| Low-level peripherals | 40 pin 接头 |
| GPIO(1x3)口 | UART, ground. |
| LED灯 | 电源指示灯 |
| 按键 | 电源按键(SW602) |
| 支持的操作系统 | Android4.4,Ubuntu,Debian 等操作系统. |
| 产品尺寸 | 67mm×42mm |
| 重量 | 35g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi 2G-IoT](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_2G-IoT)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-2g-iot/guide/quick-start)或[Orange Pi 2G-IoT 概览](/docs/products/orangepi-2g-iot/basics/overview)。
