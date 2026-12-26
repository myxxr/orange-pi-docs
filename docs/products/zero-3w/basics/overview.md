---
title: Orange Pi Zero 3W
description: Orange Pi Zero 3W 产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi Zero 3W

<img src={useBaseUrl('/img/products/zero-3w.webp')} alt="Orange Pi Zero 3W 开发板" width="520" />

Orange Pi Zero 3W 是一款 65×32mm 的迷你单板计算机,搭载全志 A733 处理器(2×Cortex-A76 + 6×Cortex-A55,最高 2.0GHz),内置最高 3 TOPS NPU 与玄铁 E902 RISC-V 实时协处理器,支持最高 16GB LPDDR5 内存、Wi-Fi 6 + 蓝牙 5.4、双屏异显与 PCIe 3.0 扩展。

完整参数表见[硬件规格](/docs/products/zero-3w/basics/hardware-specs)。

## 核心特性

- **处理器**: 全志 A733,2×Cortex-A76 + 6×Cortex-A55,最高 2.0GHz
- **GPU**: Imagination PowerVR BXM-4-64 MC1,支持 OpenGL ES 3.2、Vulkan 1.3、OpenCL 3.0
- **NPU**: 最高 3 TOPS @INT8,支持 INT8 / INT16 / FP16 / BF16 混合精度
- **协处理器**: 玄铁 E902 RISC-V 实时协处理器(最高 200MHz)
- **内存**: 板载 LPDDR5 最高 16GB(1GB 版本为 LPDDR4/4X)
- **存储**: 板载 eMMC 8/16/32GB 可选(默认空贴)、板载 UFS 32/64/128GB 可选(默认空贴)、TF 卡槽最高 128GB
- **无线**: Wi-Fi 6 + 蓝牙 5.4(BLE),支持外接天线
- **显示**: 1×Mini HDMI 2.0(最高 4K@60fps)、1×4-lane MIPI-DSI、1×Type-C(DP Alt 模式,最高 4K@60fps),支持双屏异显
- **摄像头**: 2×4-lane MIPI CSI
- **高速扩展**: 1×PCIe 3.0 1-Lane FPC 插座
- **扩展接口**: 40Pin,支持 GPIO、UART、I2C、SPI、PWM
- **供电**: Type-C 5V/3A DCIN
- **尺寸**: 65mm × 32mm × 1.2mm

<img src={useBaseUrl('/img/docs/zero-3w/ports.webp')} alt="Orange Pi Zero 3W 接口标注图" width="720" />

> 注意板上有两个 Type-C 接口:一个为 **Type-C 5V/3A 电源口**,另一个为 **Type-C & DP1.4 接口**(显示输出),接线时请按丝印区分。

## 适用场景

- 嵌入式 AI 项目与边缘计算网关
- 智能显示终端(双屏异显)
- 轻量级服务器
- 教育与创客开发

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi Zero 3W 硬件规格](/docs/products/zero-3w/basics/hardware-specs) | 处理器、内存、存储、接口、供电与尺寸完整参数表 |
| [快速上手](/docs/products/zero-3w/guide/quick-start) | 配件、烧录、首次启动与登录步骤 |
| [镜像烧录](/docs/products/zero-3w/guide/flashing) | TF 卡 / eMMC / UFS 镜像烧录说明 |
| [调试串口](/docs/products/zero-3w/guide/serial-console) | 调试串口接线与连接方法 |
| [网络配置](/docs/products/zero-3w/guide/network) | Wi-Fi 6 连接、静态 IP 与 SSH |
| [GPIO 与扩展接口](/docs/products/zero-3w/guide/gpio) | 40Pin 扩展接口、PCIe FPC 与官方引脚图 |
| [供电方式](/docs/products/zero-3w/guide/power) | Type-C 5V/3A 供电与双 Type-C 口区分 |
| [下载镜像与资料](/docs/products/zero-3w/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi Zero 3W 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-Zero-3W.html)
- **官网参数页**：[Orange Pi Zero 3W 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-Zero-3W.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi Zero 3W 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-Zero-3W.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
