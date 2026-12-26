---
title: Orange Pi Plus 2E 硬件规格
description: Orange Pi Plus 2E的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi Plus 2E 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi Plus 2E 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 全志H3 ARM Cortex-A7四核 |
| GPU | Mali400MP2 GPU @600MHz Supports OpenGL ES 2.0 |
| 内存 | 2GB DDR3 (与GPU共享） |
| 板载存储 | TF卡插槽（最大32GB）; 16GB eMMC Flash存储器 |
| 板载网络 | 10/100M/1000M 以太网 RJ45, WIFI 板载网络 |
| 视频输入 | CSI接口的摄像头 |
| 音频输入 | MIC |
| 视频输出 | HDMI, CVBS |
| 音频输出 | 3.5 mm 音频口和HDMI |
| 电源 | DC输入，MicroUSB (OTG)不能用作电源输入 |
| USB 2.0 端口 | 3个 USB 2.0 HOST, 1个 USB 2.0 OTG |
| Low-level peripherals | 40 pin 接头, 兼容树莓派 |
| 调试串口 | UART-TX,UART-RX,GND |
| LED灯 | 电源指示灯和状态指示灯 |
| 按键 | 电源键(SW4)，Recovery 键(SW3)，升级键(SW2) |
| 红外接收 | 支持红外遥控（需要通过转接板扩展） |
| 支持的操作系统 | Android,Ubuntu,Debian等操作系统 |
| 产品尺寸 | 93mm×60mm |
| 重量 | 47g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi Plus 2E](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_Plus_2E)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-plus-2e/guide/quick-start)或[Orange Pi Plus 2E 概览](/docs/products/orangepi-plus-2e/basics/overview)。
