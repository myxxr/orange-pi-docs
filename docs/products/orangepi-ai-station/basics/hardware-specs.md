---
title: Orange Pi AI Station 硬件规格
description: Orange Pi AI Station的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi AI Station 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU / NPU | 昇腾 310 系列：NPU 10 个 AI 核 @1.08GHz、16 个 CPU 核 @1.9GHz、8 个 Vector 核 @1GHz；算力 **176 TOPS** |
| 内存 RAM | LPDDR4X 48GB / 96GB（可选），速率 4266MHz |
| ROM（SPI Flash） | SPI Flash 16MB |
| SSD | 支持 256GB / 512GB / 1TB / 2TB 2280 NVMe SSD，M.2 插座 ×1（PCIe 4.0 x4） |
| eMMC | 支持 eMMC，最大支持 256GB |
| TF 卡 | 支持 TF 卡存储，**不支持用 TF 卡启动操作系统** |
| Wi-Fi / BT | 板贴 Wi-Fi + BT 二合一模块（802.11ac 1×1，2.4GHz/5GHz Wi-Fi 11ac + BT4.2） |
| 以太网 | RJ45 千兆网口 ×2（2×1G） |
| USB | USB 3.0（单口限流 1A）×3（USB-A） |
| 音频接口 | 3.5mm 立体声耳机接口 |
| HDMI | HDMI（1080P@60fps）×1 |
| 电源接口 | DC 5.5×2.5mm 圆口，**12V 10A** |
| 电源适配器 | 标配 DC 12V / 10A 适配器 |
| 风扇接口 | 4Pin 12V 风扇接口 ×1 |
| 按键 | 关机键（轻触开关按键）、复位键（轻触开关按键） |
| 调试串口 | 3Pin 排针 |
| 拨码开关 | **3 档拨码开关**（控制启动方式） |
| RTC | 2Pin 立式座子（纽扣电池接口） |
| LED 指示灯 | 绿色 LED ×2（上电指示灯、系统指示灯） |
| 40Pin 拓展接口 | I2C、SPI、PWM、GPIO、UART |
| 支持的操作系统 | openEuler 22.03 |

:::danger
**TF 卡不能启动系统！** 官方参数页明确标注「TF：支持 TF 卡存储（**不支持启动操作系统**）」。Orange Pi AI Station 的系统需要通过 3 档拨码开关配置，从 eMMC 或 NVMe SSD 等介质启动——这与绝大多数 Orange Pi 开发板相反，千万不要只烧录一张 TF 卡就开机。
:::

:::warning
**供电为 DC 12V 圆口，不是 Type-C**：电源接口是 **DC 5.5×2.5mm** 圆形插头（12V/10A），请使用原装 120W 适配器，不要插错电压。
:::
