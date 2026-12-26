---
title: Orange Pi RV2
description: Orange Pi RV2产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi RV2

<img src={useBaseUrl('/img/products/orangepi-rv2.png')} alt="Orange Pi RV2 产品图" width="520" />

Orange Pi RV2 是一款 RISC-V 架构的 AI 开发板，搭载开芯微 Ky X1 八核 RISC-V AI CPU，提供 2 TOPS AI 算力，支持 2GB/4GB/8GB LPDDR4X 内存、双千兆网口、双屏显示与 Wi-Fi 5，官方适配 Ubuntu 24.04 与 OpenHarmony 5.0。

完整参数表见[Orange Pi RV2 硬件规格](/docs/products/orangepi-rv2/basics/hardware-specs)。

## 核心特性

- 开芯微 Ky X1 8 核 RISC-V AI CPU，提供 2 TOPS AI 算力
- LPDDR4X 内存：2GB / 4GB / 8GB 可选
- 支持双 M.2 M-Key NVMe SSD（PCIe 2.0 2-Lane）、eMMC 模块、SPI Flash 与 TF 卡
- 双千兆以太网（YT8531C-CA）+ Wi-Fi 5 / BT 5.0（AP6256）
- 支持 Ubuntu 24.04 与 OpenHarmony 5.0；支持双屏异显（最高 1920×1440@60fps）
- 供电 Type-C **5V/5A**（手册也写 5V/4A 或 5V/5A），**不支持 PD 协商**

## 适用场景

- RISC-V 架构与软件生态开发
- 轻量级 AI 推理（2 TOPS）
- OpenHarmony 5.0 应用适配
- 双网口网络应用与边缘网关

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi RV2 硬件规格](/docs/products/orangepi-rv2/basics/hardware-specs) | Orange Pi RV2完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-rv2/guide/quick-start) | RV2 的配件、上电启动顺序、默认登录账号与指示灯状态。 |
| [镜像烧录](/docs/products/orangepi-rv2/guide/flashing) | RV2 支持的全部烧录方式：TF、eMMC、SPI Flash+NVMe、SPI Flash+USB 与 OpenHarmony。 |
| [调试串口](/docs/products/orangepi-rv2/guide/serial-console) | RV2 3Pin 调试串口的接线、115200 波特率与 PuTTY/MobaXterm 设置。 |
| [GPIO 与 26Pin 排针](/docs/products/orangepi-rv2/guide/gpio) | RV2 26Pin 排针功能、官方引脚图与 5V 引脚供电说明。 |
| [网络配置](/docs/products/orangepi-rv2/guide/network) | RV2 双千兆网口、Wi-Fi 5（AP6256）连接与静态 IP 设置。 |
| [供电与散热](/docs/products/orangepi-rv2/guide/power) | RV2 的 5V/5A 非 PD 供电要求、排针输出与按键说明。 |
| [下载镜像与资料](/docs/products/orangepi-rv2/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi RV2 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-RV2.html)
- **官网参数页**：[Orange Pi RV2 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-RV2.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi RV2 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-RV2.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
