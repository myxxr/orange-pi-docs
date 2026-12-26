---
title: Orange Pi Zero 4
description: Orange Pi Zero 4 产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi Zero 4

<img src={useBaseUrl('/img/products/zero-4.webp')} alt="Orange Pi Zero 4 开发板" width="520" />

Orange Pi Zero 4 是一款 50×55mm 的小尺寸单板计算机,搭载全志 A733 处理器(2×Cortex-A76 + 6×Cortex-A55,最高 2.0GHz),内置最高 3 TOPS NPU,支持最高 16GB LPDDR5/LPDDR4X/LPDDR4 内存,板载千兆网口、Wi-Fi 6 + 蓝牙 5.4、Mini HDMI 与 Type-C 双显示输出。

完整参数表见[硬件规格](/docs/products/zero-4/basics/hardware-specs)。

## 核心特性

- **处理器**: 全志 A733,2×Cortex-A76 + 6×Cortex-A55,最高 2.0GHz
- **GPU**: Imagination PowerVR BXM-4-64 MC1
- **NPU**: 最高 3 TOPS,支持 INT8 / FP16 等混合精度
- **内存**: LPDDR5 / LPDDR4X / LPDDR4,最高 16GB
- **存储**: TF 卡槽(最大 128GB),可选板载 eMMC(8/16/32GB)或 UFS(32/64/128GB)
- **无线**: Wi-Fi 6 + 蓝牙 5.4
- **有线网络**: RJ45 千兆以太网(板载 YT8531C)
- **显示**: Mini HDMI 2.0(最高 4K@60fps)、Type-C(支持 USB 3.1 & eDP/DP1.4)
- **摄像头**: 2×22Pin FPC(MIPI CSI 4-Lane)
- **高速扩展**: 16Pin FPC(PCIe 3.0 & USB 3.1)
- **通用扩展**: 13Pin(USB2.0、I2C、UART、PWM、I2S、TWI 数字 MIC、红外接收、GPIO)、26Pin(I2C、UART、PWM、SPI、GPIO)、2Pin 风扇接口
- **供电**: Type-C 5V/3A
- **尺寸**: 50mm × 55mm × 1.2mm

<img src={useBaseUrl('/img/docs/zero-4/ports.webp')} alt="Orange Pi Zero 4 接口标注图" width="720" />

> 注意板上有两个 Type-C 接口:一个为 **Type-C 5V/3A 电源口**,另一个为 **Type-C & DP1.4 接口**(支持 USB 3.1 与显示输出),接线时请按丝印区分。

## 适用场景

- 4K 智能电视盒子
- 边缘 AI 与物联网智能网关
- 网络附加存储(NAS)与家庭服务器
- 创客开发

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi Zero 4 硬件规格](/docs/products/zero-4/basics/hardware-specs) | 处理器、内存、存储、网络、接口、供电与尺寸完整参数表 |
| [快速上手](/docs/products/zero-4/guide/quick-start) | 配件、烧录、首次启动与登录步骤 |
| [镜像烧录](/docs/products/zero-4/guide/flashing) | TF 卡 / eMMC / UFS 镜像烧录说明 |
| [调试串口](/docs/products/zero-4/guide/serial-console) | 调试串口接线与连接方法 |
| [网络配置](/docs/products/zero-4/guide/network) | 千兆网口、Wi-Fi 6、静态 IP 与 SSH |
| [GPIO 与扩展接口](/docs/products/zero-4/guide/gpio) | 26Pin / 13Pin / 16Pin FPC 与官方引脚图 |
| [供电方式](/docs/products/zero-4/guide/power) | Type-C 5V/3A 供电与双 Type-C 口区分 |
| [下载镜像与资料](/docs/products/zero-4/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi Zero 4 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-Zero-4.html)
- **官网参数页**：[Orange Pi Zero 4 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-Zero-4.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi Zero 4 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-Zero-4.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
