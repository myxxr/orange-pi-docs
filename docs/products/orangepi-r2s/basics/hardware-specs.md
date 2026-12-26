---
title: Orange Pi R2S 硬件规格
description: Orange Pi R2S的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi R2S 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 处理器 | Ky X1 8 核 RISC-V AI 处理器，2.0 TOPS 算力 |
| 内存 | LPDDR4X：2GB / 4GB / 8GB |
| 存储 | 板载 eMMC：8GB（出厂预装 OpenWRT 系统）；TF 卡转接口 |
| 以太网 | 2× 1000M（千兆）以太网 + 2× 2.5G 以太网 |
| USB | USB 3.0 ×1；USB 2.0 ×1（可用于软件升级及烧录软件，公对公连接电脑） |
| 按键 | MASKROM 键 ×1 |
| 状态灯 | 电源指示灯 ×1；1000M 以太网指示灯 ×2；2.5G 以太网指示灯 ×2（共 5 个 LED） |
| 调试串口 DEBUG | 3Pin 调试串口，3.3V 电平（波特率 115200） |
| 电源 | Type-C **5V/3A** DC IN（不支持 PD 协商） |
| PCB 尺寸 | 79.2mm × 46mm × 1.6mm |
| 支持的 OS | OpenWrt、Ubuntu（手册针对 Ubuntu Server 说明） |

:::warning
**R2S 没有 GPIO 扩展排针**：它与 R1 Plus LTS 一样是面向软路由设计的单板，板载引出的是 4 个网口、USB 与调试串口，**不要按普通 40Pin 开发板去找 GPIO 排针**。
:::

:::warning
**固定 5V/3A 供电**：Type-C 口不支持 PD 协商，只能接 5V 电源，严禁接入高于 5V 的电源适配器。
:::
