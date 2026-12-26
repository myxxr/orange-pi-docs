---
title: Orange Pi AI Studio Pro
description: Orange Pi AI Studio Pro产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi AI Studio Pro

<img src={useBaseUrl('/img/products/orangepi-ai-studio-pro.png')} alt="Orange Pi AI Studio Pro 产品外观图" width="520" />

Orange Pi AI Studio Pro 采用「双芯」昇腾方案（2× Ascend 310P 处理器）打造的高性能 USB4 推理解析卡，整卡集成 16 个 DaVinci AI Core 与 16 个 CPU 核，算力翻倍至 352 TOPS INT8，配备 96GB/192GB LPDDR4X 大内存，通过 USB4（兼容雷电 4）外接主机提供更强的训推一体算力。

完整参数表见[Orange Pi AI Studio Pro 硬件规格](/docs/products/orangepi-ai-studio-pro/basics/hardware-specs)。

## 核心特性

- **2× Ascend 310P** 双芯配置：共 **16 个 DaVinci AI Core + 16 个 CPU 核**
- 算力：INT8 **352 TOPS**，FP16 **176 TFLOPS**（单颗算力的两倍）
- LPDDR4X **96GB / 192GB** 内存（最大速率 4266Mbps）
- 供电 **DC 5.5×2.5mm 圆口 12V 20A（标准 240W）**
- 双风扇散热：**2× 4Pin 12V PWM 风扇**，另带幻彩灯接口；提供 **2× 3Pin 调试串口**
- 当前官方适配 **Ubuntu 22.04.5（内核 Linux 5.15）**；参数页标注 Windows 为「即将支持」

## 适用场景

- 双芯大模型推理与训推一体实验
- 大规模特征检索与高并发视频解析
- 智慧交通与智慧城市中心级边缘算力
- 高并发推理服务与多模型并行

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi AI Studio Pro 硬件规格](/docs/products/orangepi-ai-studio-pro/basics/hardware-specs) | Orange Pi AI Studio Pro完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-ai-studio-pro/guide/quick-start) | AI Studio Pro 双芯加速卡的配件、240W 电源与 USB4 连接启动流程。 |
| [主机与系统要求](/docs/products/orangepi-ai-studio-pro/guide/host-system) | AI Studio Pro 对 USB4/雷电4 主机、Ubuntu 22.04.5 Linux 5.15 内核及 Windows 状态说明。 |
| [驱动与固件安装](/docs/products/orangepi-ai-studio-pro/guide/driver-setup) | AI Studio Pro 的 310P 驱动、固件与 Ascend-mindx-toolbox 安装步骤。 |
| [状态监控与散热](/docs/products/orangepi-ai-studio-pro/guide/npu-monitoring) | AI Studio Pro 的 npu-smi 温度/功率/利用率查询、双风扇 PWM 控制与指示灯。 |
| [大模型推理与预置案例](/docs/products/orangepi-ai-studio-pro/guide/inference) | AI Studio Pro 的双芯推理、预装模型与 MindIE 推理服务部署建议。 |
| [常见故障排查](/docs/products/orangepi-ai-studio-pro/guide/troubleshooting) | AI Studio Pro 的 240W 供电、双芯识别不全、USB4 链路与驱动问题排查。 |
| [下载镜像与资料](/docs/products/orangepi-ai-studio-pro/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi AI Studio Pro 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-AI-Studio-Pro.html)
- **官网参数页**：[Orange Pi AI Studio Pro 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-AI-Studio-Pro.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi AI Studio Pro 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-AI-Studio-Pro.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
