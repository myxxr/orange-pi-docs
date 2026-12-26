---
title: Orange Pi AIpro（20T）
description: Orange Pi AIpro（20T）产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi AIpro（20T）

<img src={useBaseUrl('/img/products/orangepi-aipro-20t.webp')} alt="Orange Pi AIpro（20T） 产品图" width="520" />

Orange Pi AIpro（20T）是基于昇腾 AI 处理器的高算力开发板，配备 1 个 DaVinci V300 AI Core 与 4 个 TAISHAN V200M 处理器核，AI 算力达 20 TOPS，提供 12GB/24GB LPDDR4X 内存、双 2.5G 网口、双 HDMI 2.0 与 Wi-Fi 5，支持 Ubuntu、openEuler 与 OpenHarmony。

完整参数表见[Orange Pi AIpro（20T） 硬件规格](/docs/products/orangepi-aipro-20t/basics/hardware-specs)。

## 核心特性

- 20 TOPS 昇腾 AI 算力：1× DaVinci V300 AI Core（1.224GHz）+ 4× TAISHAN V200M 核（1.6GHz）
- LPDDR4X 12GB / 24GB（4266Mbps）
- 双 2.5G 以太网口、2× HDMI 2.0（4K@60）+ 4-Lane MIPI DSI
- 支持 TF / eMMC / NVMe SSD / SATA SSD，由背面 3 个拨码开关选择启动介质
- 支持 OpenHarmony（需刷入对应 NPU Firmware，与 NVMe Linux 启动的 Firmware 不同）
- Type-C PD 20V（标准 65W）供电；支持 Type-C USB 串口或 40Pin uart0 调试（115200）

## 适用场景

- 端侧大模型与昇腾 AI 推理开发
- OpenHarmony 系统适配与开发
- 多路高清视频分析与机器视觉
- openEuler / Ubuntu 桌面与服务端应用

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi AIpro（20T） 硬件规格](/docs/products/orangepi-aipro-20t/basics/hardware-specs) | Orange Pi AIpro（20T）完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-aipro-20t/guide/quick-start) | AIpro 20T 的配件、3 拨码开关、HDMI0 主屏、默认账号与 LED。 |
| [镜像烧录](/docs/products/orangepi-aipro-20t/guide/flashing) | AIpro 20T 的 TF、eMMC、NVMe、SATA SSD 及 OpenHarmony TF 烧录方法。 |
| [固件与 OpenHarmony](/docs/products/orangepi-aipro-20t/guide/firmware-openharmony) | AIpro 20T 的 NPU Firmware 更新，以及 OpenHarmony 与 Linux NVMe 固件切换注意事项。 |
| [调试串口](/docs/products/orangepi-aipro-20t/guide/serial-console) | AIpro 20T 通过 Type-C USB 调试口或 40Pin uart0 调试串口的方法（115200）。 |
| [GPIO 与 40Pin 扩展](/docs/products/orangepi-aipro-20t/guide/gpio) | AIpro 20T 40Pin 引脚图、复用功能与接线注意事项。 |
| [网络、显示与供电](/docs/products/orangepi-aipro-20t/guide/network-power) | AIpro 20T 的双 2.5G 网口、Wi-Fi 天线、双 HDMI/MIPI 显示与 PD 供电要点。 |
| [下载镜像与资料](/docs/products/orangepi-aipro-20t/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi AIpro（20T） 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-AIpro-20T.html)
- **官网参数页**：[Orange Pi AIpro（20T） 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-AIpro-20T.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi AIpro（20T） 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-AIpro-20T.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
