---
title: Orange Pi CM5 硬件规格
description: Orange Pi CM5 核心板与 CM5 Base 底板的处理器、内存、存储、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi CM5 硬件规格

以下规格整理自香橙派官网 CM5 参数页与《Orange Pi CM5 Base 底板 + 核心板 用户手册 v1.3》。

## CM5 核心板规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | Rockchip RK3588S(8nm LP 制程) |
| CPU | 8 核 64 位:4×Cortex-A76(2.4GHz)+ 4×Cortex-A55(1.8GHz) |
| GPU | ARM Mali-G610,兼容 OpenGL ES1.1/2.0/3.2、OpenCL 2.2、Vulkan 1.2 |
| NPU | 6 TOPS,支持 INT4/INT8/INT16 混合运算 |
| PMU | RK806-1 |
| 内存 | LPDDR4/4X/5:2GB / 4GB / 8GB / 16GB / 32GB(以所购版本与官方参数页为准) |
| 板载存储 | eMMC:32GB / 64GB / 128GB / 256GB |
| 板对板连接器 | 3×100Pin,型号 DF40C-100DP-0.4V(51) |
| 连接器引出接口 | 1×Type-C 或 DP1.4;1×HDMI 2.1 或 eDP1.3;3×USB2.0;USB3.0×1 + USB2.0×3;1×SDMMC;1×4-lane MIPI DPHY TX;1×2-lane MIPI DPHY TX;2×2-lane MIPI DPHY RX;1×4-lane MIPI CSI RX 或 2×2-lane MIPI CSI RX;1×SATA III 或 PCIe2.0;1×SATA III / PCIe2.0 / USB3.0;SDIO 3.0 或 RGMII;I2C、I2S、UART、SPI、CAN、PWM、SPDIF、PDM、GPIO 等 |
| 控制信号 | POWER_ON、RESET、MASKROM、RECOVERY 等 |
| 供电 | 输入:DC 5V(Max 1800mA);输出:DC 3.3V(Max 600mA)与 DC 1.8V(Max 600mA) |
| PCB 尺寸 | 55mm × 40mm × 1.6mm |

<img src={useBaseUrl('/img/docs/cm5/core-front.png')} alt="Orange Pi CM5 核心板正面" width="420" />

## CM5 Base 底板规格

| 项目 | 规格 |
| --- | --- |
| 板对板连接器 | 3×100PIN,0.4mm 间距(DF40C-100DS-0.4V) |
| 存储 | MicroSD(TF)卡槽;eMMC 模块 |
| USB | 1×USB3.1 + 1×USB2.0 |
| 视频输出 | HDMI 2.1,最高 8K@60Hz |
| 摄像头 | 4×MIPI CSI 2-Lane |
| 音频 | HDMI 音频输出 |
| 以太网 | 1×1000M(YT8531C-CA)+ 2×2.5G(RTL8125B) |
| 12Pin 扩展接口 | 12Pin FPC 插座(Pitch 0.5mm),支持 UART、PWM、I2C、SPI、CAN、GPIO 等功能 |
| 按键 | MaskROM、RESET、USER 按键与开关机按键 |
| 供电 | Type-C 供电,5V@4A 或 5V@5A(不支持 PD 协商) |
| RTC 电池接口 | 2Pin,1.25mm 规格,用于给 RTC 模块供电 |
| LED | 电源指示灯(红色 PWR)+ 3×网口指示灯(绿色) |
| 风扇接口 | 5V 2Pin 1.25mm 插座,可通过 PWM 调速与开关 |
| 红外 | 红外接收器 |
| ADC | 4Pin 单排插针(Pitch 2.54mm),两路 ADC 输入,最大输入 1.8V,12Bit |
| 调试串口 | 3Pin 调试串口(GND、RX、TX),波特率 1500000 |
| PCB 尺寸 | 90mm × 66mm × 1.6mm |
| 支持系统 | Orange Pi OS、Android 12.1 / 13、OpenWRT、Debian 11 / 12、Ubuntu 20.04 / 22.04 等 |

<img src={useBaseUrl('/img/docs/cm5/baseboard-top.png')} alt="Orange Pi CM5 Base 底板俯视图" width="520" />

<img src={useBaseUrl('/img/docs/cm5/baseboard-dimensions.png')} alt="Orange Pi CM5 Base 底板尺寸图" width="620" />

:::note
**版本差异**:官网参数页列出内存支持 LPDDR4/4X/5、容量最高 32GB;用户手册 v1.3 的表格列出 LPDDR4/4x 2GB/4GB/8GB/16GB。不同批次或版本的核心板配置可能不同,请以实物与官方最新资料为准。
:::

:::warning
**供电与接线**:CM5 Base 底板仅支持 Type-C 5V 供电(5V@4A 或 5V@5A),**不支持 PD 协商**;不要接入高于 5V 的适配器,也不要通过电脑 USB 口给底板供电。接线或插拔核心板前请先断电,并注意板对板连接器方向。
:::

下一步建议查看[快速上手](/docs/products/orangepi-cm5/guide/quick-start)或 [Orange Pi CM5 概览](/docs/products/orangepi-cm5/basics/overview)。
