---
title: Orange Pi AIpro（8T）
description: Orange Pi AIpro（8T）产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi AIpro（8T）

<img src={useBaseUrl('/img/products/orangepi-aipro-8t.png')} alt="Orange Pi AIpro（8T） 产品图" width="520" />

Orange Pi AIpro（8T）是香橙派与华为昇腾生态合作的 AI 开发板，采用昇腾 310B 系列方案（4 核 64 位 CPU + AI 处理器），提供 8 TOPS AI 算力，配备 LPDDR4X 8GB/16GB 内存、双 HDMI 2.0 输出、千兆网口与 Wi-Fi 5，支持 Ubuntu 与 openEuler 系统。

完整参数表见[Orange Pi AIpro（8T） 硬件规格](/docs/products/orangepi-aipro-8t/basics/hardware-specs)。

## 核心特性

- 昇腾 AI 处理器，8 TOPS 算力，4 核 64 位 CPU + 集成图形处理器
- LPDDR4X 8GB/16GB，速率 3200Mbps
- 支持 TF 卡、eMMC 模块、M.2 2280 NVMe / SATA SSD 多种启动介质
- 2× HDMI 2.0（4K@60）+ MIPI DSI，双 MIPI CSI 摄像头接口
- Type-C PD 20V 供电（标准 65W），**不是 5V 普通电源**
- 板载 CH343P 串口芯片，可用一根 Micro USB 数据线直接调试串口

## 适用场景

- 昇腾 Ascend C / MindSpore 模型开发与推理
- 边缘视觉识别与视频分析
- openEuler / Ubuntu ARM64 原生开发
- 高校 AI 教学与实验平台

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi AIpro（8T） 硬件规格](/docs/products/orangepi-aipro-8t/basics/hardware-specs) | Orange Pi AIpro（8T）完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-aipro-8t/guide/quick-start) | Orange Pi AIpro 8T 的配件、拨码设置、首次启动与默认账号。 |
| [镜像烧录](/docs/products/orangepi-aipro-8t/guide/flashing) | AIpro 8T 的 TF 卡、eMMC、NVMe SSD 与 SATA SSD 烧录方法。 |
| [调试串口](/docs/products/orangepi-aipro-8t/guide/serial-console) | AIpro 8T 通过 Micro USB 或 40Pin uart0 连接串口的两种方式与 115200 波特率。 |
| [GPIO 与 40Pin 扩展](/docs/products/orangepi-aipro-8t/guide/gpio) | AIpro 8T 40Pin 排针功能、wiringOP 安装与引脚图。 |
| [AI 应用与昇腾开发](/docs/products/orangepi-aipro-8t/guide/ai-development) | AIpro 8T 的昇腾 AI 环境、MindSpore 在线推理样例与内存/Swap 注意事项。 |
| [供电、风扇与电池](/docs/products/orangepi-aipro-8t/guide/power) | AIpro 8T 的 20V PD-65W 供电、12V/风扇接口、3 串电池接口与按键说明。 |
| [下载镜像与资料](/docs/products/orangepi-aipro-8t/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi AIpro（8T） 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-AIpro.html)
- **官网参数页**：[Orange Pi AIpro（8T） 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-AIpro.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi AIpro（8T） 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-AIpro.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
