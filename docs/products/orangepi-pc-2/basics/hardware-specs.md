---
title: Orange Pi PC 2 硬件规格
description: Orange Pi PC 2的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi PC 2 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi PC 2 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 全志H5四核64位Cortex-A53处理器 |
| GPU | 六核Mali450 GPU; 支持OpenGL ES 2.0和OpenVG1.1 |
| 内存 | 1GB DDR3 (与GPU共享） |
| 板载存储 | TF卡插槽，2MB SPI Flash |
| 板载网络 | 10/100/1000M 以太网 |
| 视频输入 | 具有CSI接口的摄像头 |
| 音频输入 | MIC |
| 视频输出 | HDMI和CVBS输出 |
| 音频输出 | HDMI和3.5 mm音频口 |
| 电源 | DC输入，MicroUSB (OTG)不能用作电源输入 |
| USB 2.0 端口 | 3个 USB 2.0 HOST和1个 USB 2.0 OTG |
| 40pin 接头 | 带有I2C、SPI、UART以及多个 GPIO 口 |
| 调试串口 | UART-TX,UART-RX,GND |
| 按键 | 电源（SW4） |
| LED灯 | 电源指示灯和状态指示灯 |
| 红外接收 | 支持红外遥控 |
| 支持的操作系统 | Android,Ubuntu,Debian等操作系统 |
| 产品尺寸 | 85mm×55mm |
| 重量 | 70g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi PC 2](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_PC_2)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-pc-2/guide/quick-start)或[Orange Pi PC 2 概览](/docs/products/orangepi-pc-2/basics/overview)。
