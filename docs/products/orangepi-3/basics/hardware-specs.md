---
title: Orange Pi 3 硬件规格
description: Orange Pi 3的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 3 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi 3 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 全志H6四核64位1.8GHz高性能Cortex-A53处理器 |
| GPU | High-performance multi-core GPU Mali T720; OpenGL ES3.1/3.0/2.0/1.1 |
| 内存 | 1GB/2GB LPDDR3 (与GPU共享） |
| 板载存储 | TF卡插槽、8GB EMMC（空贴EMMC的版本没有） |
| 以太网 | RTL8211E芯片，支持10/100M/1000M以太网 |
| WIFI+蓝牙 | AP6256芯片、支持IEEE 802.11 a/b/g/n/ac、BT5.0 |
| mini PCIE | Supports x1 Gen2(5.0Gbps) lane; Complies with PCI Express Base 2.0 Specification |
| 视频输出 | HDMI 2.0a 、TV CVBS output |
| 音频输出 | HDMI输出、3.5mm音频口 |
| 电源 | DC电源、Micro USB接口输入 |
| 电源管理芯片 | AXP805 |
| USB 端口 | 4个USB 3.0 HOST、1个USB 2.0 HOST、1个OTG接口 |
| 26pin接头 | 带有I2Cx1、SPIx1、UARTx1以及多个GPIO口 |
| 调试串口 | UART-TX,UART-RX,GND |
| LED灯 | 电源指示灯和状态指示灯 |
| 红外接收 | 支持红外遥控器 |
| 按键 | 电源按键（SW4） |
| 支持的操作系统 | Android 7.0、Ubuntu、Debian等操作系统 |
| 产品尺寸 | 90mm×64mm |
| 重量 | 75g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi 3](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_3)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-3/guide/quick-start)或[Orange Pi 3 概览](/docs/products/orangepi-3/basics/overview)。
