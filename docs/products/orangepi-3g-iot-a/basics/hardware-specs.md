---
title: Orange Pi 3G-IoT-A 硬件规格
description: Orange Pi 3G-IoT-A的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 3G-IoT-A 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi 3G-IoT-A 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | MT6572 |
| 处理器 | 双核ARM® Cortex-A7，主频高达 1.2GHz |
| 图形处理器 | ARM Mali-400 |
| 内存+存储 | 版本A：256MB DDR2+512MB EMMC Flash; 版本B：512MB DDR2+4GB EMMC Flash |
| 无线网络 | WIFI / BT / FM / GPS 四合一 |
| 射频频率 GSM WCDMA TD-CDMA CDMA2000 | 850/900/1800/1900 |
| 显示屏 | FWVGA(FPC 转接到小板 zif) |
| 电容触摸 | 支持(FPC 转接到小板 共用屏 zif) |
| 摄像头 | MIPI 接口 |
| SIM卡 | mini单SIM卡 |
| TF卡 | 支持热插拔 |
| 音频 耳机 麦克风 | 用于音频输入/输出 |
| USB | USB Host*1, Micro USB*1 |
| LED 信号灯 | USB Host*1, Micro USB*1 |
| 按键 | 电源键(SW602) |
| Low-level peripherals | 40pin 扩展口：GPIO 1.8V； 1 组SPI； 2 组 I2C； 2 组Uart； 16 个gpio |
| 电源 | Micro USB(5V 2A) 通过焊盘连接 |
| 系统 | Android 4.4 |
| 编程语言支持 | C、C++、Kotlin、Java、Shell、Pyhon 等 |
| PCB 尺寸 | 52.4mm*68.8mm |
| 重量 | 24g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi 3G-IoT-A](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_3G-IoT-A)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-3g-iot-a/guide/quick-start)或[Orange Pi 3G-IoT-A 概览](/docs/products/orangepi-3g-iot-a/basics/overview)。
