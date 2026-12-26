---
title: Orange Pi R2S
description: Orange Pi R2S产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi R2S

<img src={useBaseUrl('/img/products/orangepi-r2s.webp')} alt="Orange Pi R2S 产品图" width="520" />

Orange Pi R2S 是一款面向软路由与网络设备的 RISC-V 开发板，采用开芯微 Ky X1 八核 RISC-V 处理器，提供 2 TOPS 算力与 2GB/4GB/8GB LPDDR4X 内存，板载 8GB eMMC 和 **2× 千兆 + 2× 2.5G 共四个以太网口**，出厂 eMMC 预装 OpenWrt 系统。

完整参数表见[Orange Pi R2S 硬件规格](/docs/products/orangepi-r2s/basics/hardware-specs)。

## 核心特性

- 开芯微 Ky X1 8 核 RISC-V AI 处理器，2 TOPS 算力
- **2× 千兆以太网 + 2× 2.5G 以太网**四网口组合
- 板载 **8GB eMMC**（出厂预装 OpenWrt 系统）+ TF 卡转接口
- 板载 USB3.0 ×1、USB2.0 ×1（可用于系统升级和烧录）
- 无 40Pin GPIO 扩展排针——它是一块专用网络路由板
- Type-C **5V/3A** 固定电压供电（不支持 PD 协商）

## 适用场景

- 多网口软路由（OpenWrt）
- 2.5G 高速网关与网络分流
- 轻量级家庭服务器 / NAS
- RISC-V Linux 网络开发

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi R2S 硬件规格](/docs/products/orangepi-r2s/basics/hardware-specs) | Orange Pi R2S完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-r2s/guide/quick-start) | R2S 软路由首次通电、出厂 OpenWrt 系统、默认账号与登录方式。 |
| [镜像烧录](/docs/products/orangepi-r2s/guide/flashing) | R2S 的 TF 卡烧录、USB 存储烧录与 KyDevTool 刷写 eMMC 完整步骤。 |
| [调试串口](/docs/products/orangepi-r2s/guide/serial-console) | R2S 的 3Pin 调试串口（3.3V，115200）接线与终端软件设置。 |
| [四网口网络配置](/docs/products/orangepi-r2s/guide/network) | R2S 的 2 个千兆 + 2 个 2.5G 网口测试、IP 查看与静态 IP 设置。 |
| [接口、按键与存储](/docs/products/orangepi-r2s/guide/ports-buttons) | R2S 的 USB 接口分工、TF 卡转接口、MASKROM 按键与存储说明。 |
| [供电与常见故障排查](/docs/products/orangepi-r2s/guide/power) | R2S 的 5V/3A 非 PD 供电注意事项与常见开机/网络故障排查。 |
| [下载镜像与资料](/docs/products/orangepi-r2s/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi R2S 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-R2S.html)
- **官网参数页**：[Orange Pi R2S 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-R2S.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi R2S 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-R2S.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
