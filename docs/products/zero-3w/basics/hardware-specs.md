---
title: Orange Pi Zero 3W 硬件规格
description: Orange Pi Zero 3W 的处理器、内存、存储、无线、显示、扩展接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi Zero 3W 硬件规格

以下规格整理自香橙派官网 Zero 3W 参数页与产品页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| SoC | 全志 A733 |
| CPU | 2×Arm Cortex-A76 + 6×Arm Cortex-A55,最高 2.0GHz |
| GPU | Imagination PowerVR BXM-4-64 MC1,支持 OpenGL ES 3.2、Vulkan 1.3、OpenCL 3.0 |
| NPU | 最高 3 TOPS @INT8,支持 INT8 / INT16 / FP16 / BF16 精度混合计算 |
| 协处理器 | 玄铁 E902 RISC-V 实时协处理器(最高 200MHz) |
| 内存 | 板载 LPDDR5 最高 16GB(1GB 版本为 LPDDR4/4X) |
| 板载存储 | eMMC:8GB / 16GB / 32GB 可选(默认空贴);UFS:32GB / 64GB / 128GB 可选(默认空贴) |
| 存储扩展 | TF 卡槽,最高支持 128GB |
| 无线连接 | Wi-Fi 6 + 蓝牙 5.4(BLE),支持外接天线 |
| 显示输出 | 1×Mini HDMI 2.0(最高 4K@60fps);1×4-lane MIPI-DSI;1×Type-C(支持 DisplayPort Alt 模式,最高 4K@60fps);支持双屏异显 |
| 摄像头 | 2×4-lane MIPI CSI 接口 |
| 风扇 | 2Pin 风扇接口 |
| 高速扩展 | 1×PCIe 3.0 1-Lane FPC 插座 |
| 通用接口 | 40Pin 功能扩展接口,支持 GPIO、UART、I2C、SPI、PWM |
| 电源 | Type-C 5V/3A DCIN |
| 尺寸 | 65mm × 32mm × 1.2mm |
| 支持系统 | Android、Debian、Ubuntu、OpenHarmony 等 |
| AI 框架 | 支持 ONNX、TensorFlow、PyTorch、Caffe 等主流框架 |

<img src={useBaseUrl('/img/docs/zero-3w/ports.webp')} alt="Orange Pi Zero 3W 接口标注图" width="720" />

:::note
**版本与选配**:eMMC 与 UFS 默认空贴,需按所购版本确认;内存 1GB 版本为 LPDDR4/4X,其余容量为 LPDDR5。无线模块支持外接天线,请按板载 IPEX 座连接配套天线。
:::

:::warning
**供电与接线**:仅支持 Type-C 5V/3A 供电,不要接入高于 5V 的适配器。板上有两个 Type-C 接口,请把电源接到标注 **Type-C 5V/3A** 的电源口,不要接到 **Type-C & DP1.4** 接口;接线或插拔排线前请先断电。
:::

下一步建议查看[快速上手](/docs/products/zero-3w/guide/quick-start)或 [Orange Pi Zero 3W 概览](/docs/products/zero-3w/basics/overview)。
