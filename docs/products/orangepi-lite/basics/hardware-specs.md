---
title: Orange Pi Lite 硬件规格
description: Orange Pi Lite的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi Lite 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi Lite 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 全志H3 ARM Cortex-A7四核 |
| GPU | Mali400MP2 GPU @600MHz Supports OpenGL ES 2.0 |
| 内存 | 512MB GB DDR3 (与GPU共享） |
| 板载存储 | TF卡插槽（最大32GB） |
| 板载网络 | WIFI 板载网络 |
| 视频输入 | CSI接口的摄像头 |
| 音频输入 | MIC |
| 视频输出 | HDMI |
| 音频输出 | HDMI |
| 电源 | DC输入，MicroUSB (OTG)不能用作电源输入 |
| USB 2.0 端口 | 2个 USB 2.0 HOST, 1个 USB 2.0 OTG |
| Low-level peripherals | 40 pin 接头, 兼容树莓派 |
| 调试串口 | UART-TX,UART-RX,GND |
| LED灯 | 电源指示灯和状态指示灯 |
| 按键 | 电源（SW4） |
| 红外接收 | 支持红外遥控 |
| 支持的操作系统 | Android,Ubuntu,Debian等操作系统 |
| 产品尺寸 | 85mm×56mm |
| 重量 | 29g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi Lite](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_Lite)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-lite/guide/quick-start)或[Orange Pi Lite 概览](/docs/products/orangepi-lite/basics/overview)。
