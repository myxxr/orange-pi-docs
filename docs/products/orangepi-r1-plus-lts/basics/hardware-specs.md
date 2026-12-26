---
title: Orange Pi R1 Plus LTS 硬件规格
description: Orange Pi R1 Plus LTS的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi R1 Plus LTS 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi R1 Plus LTS 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | Rockchip RK3328; 四核ARM Cortex-A53 64位处理器,主频最高达1.5GHz |
| GPU | Mali-450MP2; Supports OpenGL ES 1.0/2.0 |
| 电源管理芯片 | RK805 |
| 内存 | 1GB LPDDR3（与GPU共享） |
| 板载存储 | TF卡插槽; 16MB SPI Flash |
| 板载以太网 | 10M/100M/1000M 以太网（YT8531C; 10M/100M/1000M USB以太网（RTL8153B） |
| 视频输出 | TV CVBS output（通过13pin转接板） |
| 音频输出 | 3.5mm音频口（通过13pin转接板） |
| 电源 | USB Type C接口5V/2A输入 |
| USB | 1个USB 2.0 HOST |
| Low-level peripherals | 13pin接头带UART、I2C、IR pin、Tv-out、AUDIO(无MIC)、2xUSB2.0（不支持）、以及1个GPIO口 |
| 调试串口 | UART-TX、UART-RX以及GND |
| 按键 | 1x复位键 |
| 风扇接口 | 1x散热风扇接口（5V） |
| LED灯 | 电源指示灯和状态指示灯 |
| 红外接收 | 支持红外遥控器（通过13pin转接板） |
| 支持的操作系统 | Android 9、Ubuntu、Debian、OpenWRT等操作系统 |
| 产品尺寸 | 56mm×57mm |
| 重量 | 30.5g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi R1 Plus LTS](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_R1_Plus_LTS)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-r1-plus-lts/guide/quick-start)或[Orange Pi R1 Plus LTS 概览](/docs/products/orangepi-r1-plus-lts/basics/overview)。
