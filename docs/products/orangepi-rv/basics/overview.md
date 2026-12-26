---
title: Orange Pi RV
description: Orange Pi RV产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi RV

<img src={useBaseUrl('/img/products/orangepi-rv.png')} alt="Orange Pi RV 产品图" width="520" />

Orange Pi RV 是基于昉·惊鸿 7110（JH7110）四核 RISC-V 处理器的开发板，配备 2GB/4GB/8GB LPDDR4 内存、M.2 NVMe 接口、4 个 USB 3.0 接口、千兆网口与 Wi-Fi 5 + 蓝牙 5.0，官方适配 Debian 等 Linux 系统。

完整参数表见[Orange Pi RV 硬件规格](/docs/products/orangepi-rv/basics/hardware-specs)。

## 核心特性

- 昉·惊鸿 7110（StarFive JH7110）四核 RISC-V 处理器，LPDDR4 2GB/4GB/8GB
- 4 个 USB 3.0 接口（通过 PCIe 转 USB3.0 HUB 扩展）
- M.2 NGFF PCIe（2280）插槽支持 NVMe SSD，另带 TF 卡槽（SDIO，最大支持 1TB）
- HDMI 2.0（最高 4K@30fps）与 2-Lane MIPI DSI 显示
- 40Pin 扩展接口（UART、I2C、GPIO 及 3V/5V 供电）
- 上电后需**长按电源键开机**；从 TF/SSD 启动依赖 SPI Flash 中的 U-Boot

## 适用场景

- RISC-V 桌面与服务器系统开发
- Debian on RISC-V 生态验证
- 轻量级 NAS 与下载机
- 工业控制与嵌入式 Linux 学习

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi RV 硬件规格](/docs/products/orangepi-rv/basics/hardware-specs) | Orange Pi RV完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-rv/guide/quick-start) | RV 的配件准备、长按电源键启动方法与默认登录账号。 |
| [镜像烧录与 SPI Flash](/docs/products/orangepi-rv/guide/flashing) | RV 的 TF/NVMe 烧录，以及 SPI Flash U-Boot 更新的三种方法与恢复启动。 |
| [调试串口](/docs/products/orangepi-rv/guide/serial-console) | RV 3Pin 调试串口接线、115200 波特率与启动日志查看。 |
| [GPIO 与 40Pin 扩展](/docs/products/orangepi-rv/guide/gpio) | RV 40Pin 排针、30Pin CSI/DSI 连接器与官方引脚图。 |
| [网络配置](/docs/products/orangepi-rv/guide/network) | RV 千兆以太网、Wi-Fi 5（AP6256）连接与网络排查。 |
| [供电、按键与指示灯](/docs/products/orangepi-rv/guide/power) | RV 的 5V/4A 供电要求、长按开机行为与红/绿 LED 状态表。 |
| [下载镜像与资料](/docs/products/orangepi-rv/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi RV 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-RV.html)
- **官网参数页**：[Orange Pi RV 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-RV.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi RV 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-RV.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
