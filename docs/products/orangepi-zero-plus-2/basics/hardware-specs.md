---
title: Orange Pi Zero Plus 2 硬件规格
description: Orange Pi Zero Plus 2的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi Zero Plus 2 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi Zero Plus 2 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 全志H3 ARM Cortex-A7四核 |
| GPU | Mali400MP2 GPU @600MHz Supports OpenGL ES 2.0 |
| 内存 | 512MB GB DDR3 (与GPU共享） |
| 板载存储 | TF卡插槽（最大32GB）; 8GB eMMC Flash存储器 |
| 板载WIFI | AP6212, IEEE 802.11 b/g/n,BT4.2 |
| 板载蓝牙 | AP6212，BT4.2 |
| 视频输入 | CSI接口的摄像头 |
| 音频输入 | MIC（需要通过转接板扩展） |
| 视频输出 | HDMI, CVBS（CVBS需要通过转接板扩展） |
| 音频输出 | HDMI和3.5 mm音频口（音频口需要通过转接板扩展 |
| 电源 | USB OTG供电 |
| USB 2.0 端口 | 2个 USB 2.0 HOST（需要通过转接板扩展） |
| Low-level peripherals | 26pin 接头, 兼容树莓派 |
| 调试串口 | UART-TX,UART-RX,GND |
| LED灯 | 电源指示灯和状态指示灯 |
| 红外接收 | 支持红外遥控（需要通过转接板扩展） |
| 支持的操作系统 | Android,Ubuntu,Debian等操作系统 |
| 产品尺寸 | 45mm×46mm |
| 重量 | 18g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi Zero Plus 2](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_Zero_Plus_2)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-zero-plus-2/guide/quick-start)或[Orange Pi Zero Plus 2 概览](/docs/products/orangepi-zero-plus-2/basics/overview)。
