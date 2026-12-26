---
title: Orange Pi AIFLY
description: Orange Pi AIFLY产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi AIFLY

<img src={useBaseUrl('/img/products/orangepi-aifly.webp')} alt="Orange Pi AIFLY 产品图" width="520" />

Orange Pi AIFLY 是一款面向无人机机载视觉与低功耗边缘场景设计的 AI 视觉开发板，基于海思 Hi3403 SoC（四核 Cortex-A55 + 内置 500MHz 32bit MCU），拥有双核异构 10.4 TOPS NPU，典型功耗仅 5.2W，支持可见光+红外双路 MIPI 摄像头与 4K@60 H.265 编码。

完整参数表见[Orange Pi AIFLY 硬件规格](/docs/products/orangepi-aifly/basics/hardware-specs)。

## 核心特性

- 海思 Hi3403：4× Cortex-A55 @1.4GHz + **内置 32bit MCU @500MHz**（可分担飞控/实时采集逻辑）
- 双核异构 NPU：**10.4 TOPS @ INT8**，支持 INT8 / FP16 多精度运算，典型功耗 **5.2W**
- 双路 MIPI CSI：2-Lane（15Pin）+ 4-Lane（22Pin / 30Pin 兼容），可接可见光 + 红外双目
- 支持 **4K@60 H.265/H.264 编码**，HDMI 2.0 + 4-Lane MIPI DSI 显示输出
- 三重存储：eMMC 插槽 + M.2 2280 NVMe SSD + TF 卡（注意 SPI Flash 与 eMMC 二选一）
- 40Pin 扩展（支持 **ADC** 与 PCM）、千兆网口、Wi-Fi 5 + BT 5.0、Type-C 5V 供电

## 适用场景

- 无人机机载视觉与视觉定位
- 可见光 + 红外热成像双目巡检
- 工业检测与自动化质检
- 便携式低功耗边缘 AI 设备

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi AIFLY 硬件规格](/docs/products/orangepi-aifly/basics/hardware-specs) | Orange Pi AIFLY完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-aifly/guide/quick-start) | Orange Pi AIFLY 的配件、首次启动与 Ubuntu 22 / OpenHarmony 系统入门。 |
| [视觉采集与 AI 能力](/docs/products/orangepi-aifly/guide/vision-ai) | AIFLY 双路 CSI 双目视觉、4K@60 编码、NPU 推理与 500MHz MCU 实时控制。 |
| [存储与启动介质](/docs/products/orangepi-aifly/guide/storage) | AIFLY 的 TF、eMMC（与 SPI 二选一）与 M.2 NVMe 存储配置及使用建议。 |
| [GPIO 与 40Pin 扩展](/docs/products/orangepi-aifly/guide/gpio) | AIFLY 40Pin 引脚图（支持 ADC 与 PCM）及外设接线说明。 |
| [网络与数据回传](/docs/products/orangepi-aifly/guide/network) | AIFLY 千兆以太网与 Wi-Fi 5 网络配置及 SSH 远程管理。 |
| [供电与低功耗设计](/docs/products/orangepi-aifly/guide/power) | AIFLY 的 5V Type-C 供电、5.2W 典型功耗与机载电池供电建议。 |
| [下载镜像与资料](/docs/products/orangepi-aifly/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi AIFLY 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-AIFLY.html)
- **官网参数页**：[Orange Pi AIFLY 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-AIFLY.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi AIFLY 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-AIFLY.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
