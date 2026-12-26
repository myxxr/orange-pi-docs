---
title: Orange Pi AI Studio
description: Orange Pi AI Studio产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi AI Studio

<img src={useBaseUrl('/img/products/orangepi-ai-studio.png')} alt="Orange Pi AI Studio 产品外观图" width="520" />

Orange Pi AI Studio 是基于昇腾 310P 处理器的高性能 USB4 推理解析卡（外接 AI 算力盒），可提供 176 TOPS INT8 算力，配备 48GB/96GB LPDDR4X 大内存，通过 USB4（兼容雷电 4）接口与 x86_64 电脑连接，为 PC 提供强大的 AI 推理、视频解析与特征检索加速能力。

完整参数表见[Orange Pi AI Studio 硬件规格](/docs/products/orangepi-ai-studio/basics/hardware-specs)。

## 核心特性

- 单颗 Ascend 310P：整卡含 **8 个 DaVinci AI Core + 8 个 CPU 核**，INT8 **176 TOPS** / FP16 **88 TFLOPS**
- LPDDR4X **48GB / 96GB** 大内存（最大速率 4266Mbps）
- **通过 USB4（兼容雷电 4）连接电脑使用**，不是独立开机的单板电脑
- 电源为 **DC 5.5×2.5mm 圆口 12V 10A（120W）** 适配器
- 侧面 **3 个 LED** 分别指示 USB4 连接、系统初始化状态与电源
- 支持 Ubuntu 22.04.5（内核 Linux 5.15）主机与 Windows 主机（需 USB4/雷电4 接口）

## 适用场景

- x86 电脑外接 AI 大模型推理加速
- OCR 识别与目标检索
- 高清视频实时分析、内容审核
- 智慧城市、智慧交通与园区算力扩容

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi AI Studio 硬件规格](/docs/products/orangepi-ai-studio/basics/hardware-specs) | Orange Pi AI Studio完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-ai-studio/guide/quick-start) | AI Studio 首次连接电脑（USB4 线 + 120W 电源）与开机初始化顺序。 |
| [主机与系统要求](/docs/products/orangepi-ai-studio/guide/host-system) | AI Studio 对主机 USB4/雷电4、PCIe 隧道及 Ubuntu 22.04.5 Linux 5.15 内核的要求。 |
| [驱动与固件安装](/docs/products/orangepi-ai-studio/guide/driver-setup) | AI Studio 的 310P NPU 驱动、固件、Ascend-mindx-toolbox 安装及官方预装镜像烧录说明。 |
| [状态监控与风扇](/docs/products/orangepi-ai-studio/guide/npu-monitoring) | AI Studio 的三个 LED 含义、npu-smi 温度/功率/利用率查询、风扇 PWM 与过温保护。 |
| [大模型推理与预置案例](/docs/products/orangepi-ai-studio/guide/inference) | AI Studio 预装模型与案例路径、CANN/MindSpore 环境与 MindIE 推理快速体验。 |
| [常见故障排查](/docs/products/orangepi-ai-studio/guide/troubleshooting) | AI Studio 不识别、USB4 不通、初始化失败、功率温度与风扇故障排查。 |
| [下载镜像与资料](/docs/products/orangepi-ai-studio/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi AI Studio 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-AI-Studio.html)
- **官网参数页**：[Orange Pi AI Studio 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-AI-Studio.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi AI Studio 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-AI-Studio.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
