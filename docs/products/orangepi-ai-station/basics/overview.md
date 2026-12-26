---
title: Orange Pi AI Station
description: Orange Pi AI Station产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi AI Station

<img src={useBaseUrl('/img/products/orangepi-ai-station.webp')} alt="Orange Pi AI Station 产品图" width="480" />

Orange Pi AI Station 是一款定位「176 TOPS 算力的 AI 迷你 PC」的独立工作站级开发主机，搭载昇腾 310 系列处理器（16 个 CPU 核 + 10 个 AI 核），配备 48GB/96GB LPDDR4X 大内存与 NVMe SSD 插槽，可直接接显示器、键鼠与网线作为个人 AI PC 或工业推理终端独立运行。

完整参数表见[Orange Pi AI Station 硬件规格](/docs/products/orangepi-ai-station/basics/hardware-specs)。

## 核心特性

- 昇腾 310 系列：16 个 CPU 核 @1.9GHz + 10 个 AI 核 @1.08GHz + 8 个 Vector 核，**176 TOPS** 算力
- LPDDR4X 内存：**48GB / 96GB**（速率 4266MHz），适合大参数模型加载
- 独立运行：支持 NVMe SSD（PCIe 4.0 x4）启动运行 **openEuler 22.03**，无需外接电脑主机
- 双千兆 RJ45 + 板贴 Wi-Fi（11ac）/ BT4.2 模块
- 40Pin 扩展口（I2C/SPI/PWM/GPIO/UART）与 3Pin 调试串口
- 供电为 **DC 12V 10A（5.5×2.5mm 圆口）**，配 120W 电源适配器

## 适用场景

- 个人本地大语言模型 PC（DeepSeek、LLaMA 等）
- 智能安防与高密度实时推理
- 工业自动化与智慧交通边缘服务器
- 智慧医疗、农业、物流场景部署

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi AI Station 硬件规格](/docs/products/orangepi-ai-station/basics/hardware-specs) | Orange Pi AI Station完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-ai-station/guide/quick-start) | AI Station 的系统启动介质（非 TF 启动）、拨码开关与首次开机步骤。 |
| [存储与系统烧录](/docs/products/orangepi-ai-station/guide/storage-flashing) | AI Station 的 NVMe SSD、eMMC、TF 数据盘与 3 档拨码启动方式说明。 |
| [调试串口](/docs/products/orangepi-ai-station/guide/serial-console) | AI Station 3Pin 调试串口的位置（参考官方引脚图 GND/RX/TX）与连接方法。 |
| [GPIO 与 40Pin 扩展](/docs/products/orangepi-ai-station/guide/gpio) | AI Station 40Pin 扩展接口（I2C/SPI/PWM/GPIO/UART）与官方引脚图。 |
| [网络配置](/docs/products/orangepi-ai-station/guide/network) | AI Station 双千兆网口、板贴 Wi-Fi/BT 模块与 SSH 网络管理。 |
| [供电、散热与硬件接口](/docs/products/orangepi-ai-station/guide/power) | AI Station 的 DC 12V/10A 圆口供电、12V 风扇、USB 限流与按键说明。 |
| [下载镜像与资料](/docs/products/orangepi-ai-station/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi AI Station 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-AI-Station.html)
- **官网参数页**：[Orange Pi AI Station 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-AI-Station.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi AI Station 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-AI-Station.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
