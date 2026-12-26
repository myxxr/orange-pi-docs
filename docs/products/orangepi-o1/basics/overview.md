---
title: Orange Pi O1
description: Orange Pi O1产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi O1

<img src={useBaseUrl('/img/products/orangepi-o1.webp')} alt="Orange Pi O1 产品图" width="520" />

Orange Pi O1 是搭载算能（SOPHGO）BM1688 TPU 处理器的 AI 边缘计算开发板，采用 8 核 ARM Cortex-A53 + RISC-V C906 异构架构，内建 16 TOPS@INT8 的 SOPHGO TPU，支持 16 路 1080P 视频解码与 10 路编码，可扩展 4G/5G 模块与双 NVMe/SATA 存储。

完整参数表见[Orange Pi O1 硬件规格](/docs/products/orangepi-o1/basics/hardware-specs)。

## 核心特性

- 算能 BM1688：8× ARM Cortex-A53 @1.65GHz + RISC-V C906 @1.2GHz 协处理器
- SOPHGO TPU：**16 TOPS@INT8**，16 路 H.264/H.265 1080P@30fps 解码、10 路编码
- LPDDR4/LPDDR4X 8GB / 16GB 内存
- 存储极其灵活：uSD 卡（≤128GB）+ eMMC 模块或 SPI Flash（二选一）+ M.2 NVMe + **SATA 3.0**
- 2× 千兆网口 + Wi-Fi 6E/BT 5.3 + **M.2 B-KEY 4G/5G 模块插槽**
- 供电 **Type-C 20V/3.25A**（65W 级），支持 **26Pin** 扩展（不是 40Pin）

## 适用场景

- 多路视频监控与 NVR 智能分析
- 端侧大语言模型私有化部署（Gemma、Qwen、Llama 等）
- 智慧交通与智慧城市边缘节点
- 4G/5G 工业网关与 AIoT 设备

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi O1 硬件规格](/docs/products/orangepi-o1/basics/hardware-specs) | Orange Pi O1完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-o1/guide/quick-start) | Orange Pi O1 的电源、存储配置与首次启动指南。 |
| [存储与多盘扩展](/docs/products/orangepi-o1/guide/storage) | Orange Pi O1 的 uSD、eMMC/SPI 二选一、NVMe 与 SATA 存储说明。 |
| [GPIO 与 26Pin 扩展](/docs/products/orangepi-o1/guide/gpio) | Orange Pi O1 的 26Pin 排针定义、引脚图与扩展注意。 |
| [网络与 4G/5G 扩展](/docs/products/orangepi-o1/guide/network-4g5g) | Orange Pi O1 双千兆网口、Wi-Fi 6E 与 M.2 B-KEY 4G/5G 通信模块扩展。 |
| [TPU 与大模型部署](/docs/products/orangepi-o1/guide/tpu-ai) | Orange Pi O1 算能 BM1688 TPU 的视觉推理与本地大语言模型部署能力。 |
| [供电与散热接口](/docs/products/orangepi-o1/guide/power) | Orange Pi O1 的 Type-C 20V/3.25A 供电、DC12V 风扇与 RTC 电池接口。 |
| [下载镜像与资料](/docs/products/orangepi-o1/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi O1 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-O1.html)
- **官网参数页**：[Orange Pi O1 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-O1.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi O1 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-O1.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
