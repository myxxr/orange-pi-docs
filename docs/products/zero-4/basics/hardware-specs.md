---
title: Orange Pi Zero 4 硬件规格
description: Orange Pi Zero 4 的处理器、内存、存储、网络、显示、扩展接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi Zero 4 硬件规格

以下规格整理自香橙派官网 Zero 4 参数页与产品页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| SoC | 全志 A733 |
| CPU | 2×Cortex-A76 + 6×Cortex-A55,最高 2.0GHz |
| GPU | Imagination PowerVR BXM-4-64 MC1 |
| NPU | 最高 3 TOPS,支持 INT8 / FP16 等混合精度 |
| 内存 | LPDDR5 / LPDDR4X / LPDDR4,最高 16GB |
| 存储 | TF 卡槽(最大 128GB);可选板载 eMMC(8/16/32GB)或 UFS(32/64/128GB) |
| 无线 | Wi-Fi 6 + 蓝牙 5.4 |
| 有线网络 | RJ45 千兆以太网(板载 YT8531C) |
| 显示 | Mini HDMI 2.0(最高 4K@60fps);Type-C(支持 USB 3.1 & eDP/DP1.4) |
| 摄像头 | 2×22Pin FPC(MIPI CSI 4-Lane) |
| 高速扩展 | 16Pin FPC(PCIe 3.0 & USB 3.1) |
| 通用扩展 | 13Pin(USB2.0、I2C、UART、PWM、I2S、TWI 数字 MIC、红外接收、GPIO);26Pin(I2C、UART、PWM、SPI、GPIO);2Pin 风扇接口 |
| 音频 | 13Pin 扩展接口提供 I2S 数字音频输入/输出与 TWI 数字 MIC 接口 |
| 电源 | Type-C 5V/3A |
| 尺寸 | 50mm × 55mm × 1.2mm |

<img src={useBaseUrl('/img/docs/zero-4/ports.webp')} alt="Orange Pi Zero 4 接口标注图" width="720" />

:::note
**版本与选配**:eMMC / UFS 为可选配置,请按所购版本确认;内存支持 LPDDR5 / LPDDR4X / LPDDR4,最高 16GB。板载 Wi-Fi 6 + 蓝牙 5.4 模块支持外接天线。
:::

:::warning
**供电与接线**:仅支持 Type-C 5V/3A 供电,不要接入高于 5V 的适配器。板上有两个 Type-C 接口,请把电源接到标注 **Type-C 5V/3A** 的电源口,不要接到 **Type-C & DP1.4** 接口;接线或插拔 FPC 排线前请先断电。
:::

下一步建议查看[快速上手](/docs/products/zero-4/guide/quick-start)或 [Orange Pi Zero 4 概览](/docs/products/zero-4/basics/overview)。
