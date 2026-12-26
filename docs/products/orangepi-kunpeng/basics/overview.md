---
title: Orange Pi Kunpeng Pro
description: Orange Pi Kunpeng Pro产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi Kunpeng Pro

<img src={useBaseUrl('/img/products/orangepi-kunpeng.png')} alt="Orange Pi Kunpeng Pro 产品图" width="520" />

Orange Pi Kunpeng Pro 是一款面向鲲鹏与昇腾原生开发生态的开发板，采用 4 核 64 位 Arm 处理器 + AI 处理器，提供 8 TOPS AI 算力与 8GB/16GB LPDDR4X 内存，运行 openEuler 22.03 系统，支持鲲鹏全栈原生开发，并可搭配 Orange Pi MSOC FPGA 扩展板使用（需 v1.2 版本）。

完整参数表见[Orange Pi Kunpeng Pro 硬件规格](/docs/products/orangepi-kunpeng/basics/hardware-specs)。

## 核心特性

- 4 核 64 位 Arm 处理器 + AI 处理器，8 TOPS AI 算力，LPDDR4X 8GB/16GB（3200Mbps）
- 支持 TF 卡、eMMC 模块、M.2 2280 NVMe / SATA SSD，两个拨码开关控制启动设备
- 千兆以太网（RTL8211F）+ Wi-Fi 5 双频 / BT 4.2（欧智通 6221BUUC）
- **v1.2 版本**的 M.2 接口额外集成 USB 转 JTAG 和 UART 信号，用于连接 Orange Pi MSOC FPGA 板
- 运行 openEuler 22.03；特定版本镜像已预装 Gowin IDE（FPGA 开发）
- Type-C PD 20V 65W 供电；支持 12V PWM 风扇与 3 串电池（2Pin 2.54mm）接口

## 适用场景

- 鲲鹏 openEuler 原生软件开发
- 昇腾 AI 应用与边缘推理
- 搭配 Orange Pi MSOC 开展 FPGA 教学（需 Kunpeng Pro v1.2）
- 国产化软硬件生态验证

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi Kunpeng Pro 硬件规格](/docs/products/orangepi-kunpeng/basics/hardware-specs) | Orange Pi Kunpeng Pro完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-kunpeng/guide/quick-start) | Kunpeng Pro 的配件、拨码设置、首次启动、默认账号与网络静态 IP 提示。 |
| [镜像烧录](/docs/products/orangepi-kunpeng/guide/flashing) | Kunpeng Pro openEuler 镜像在 TF、eMMC、NVMe SSD、SATA SSD 上的烧录方法。 |
| [调试串口](/docs/products/orangepi-kunpeng/guide/serial-console) | Kunpeng Pro 的 Micro USB（CH343P）与 40Pin uart0 串口调试方法（115200）。 |
| [GPIO 与 40Pin 扩展](/docs/products/orangepi-kunpeng/guide/gpio) | Kunpeng Pro 40Pin 排针功能（含 I2S）、引脚图与设备节点。 |
| [网络与远程登录](/docs/products/orangepi-kunpeng/guide/network) | Kunpeng Pro openEuler 默认静态 IP 192.168.10.8 的修改、Wi-Fi 天线安装、SSH 与 VNC。 |
| [供电、散热与硬件版本](/docs/products/orangepi-kunpeng/guide/power-version) | Kunpeng Pro 的 PD 供电、12V 风扇、3 串电池接口及 v1.1/v1.2 版本差异。 |
| [下载镜像与资料](/docs/products/orangepi-kunpeng/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi Kunpeng Pro 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-kunpeng.html)
- **官网参数页**：[Orange Pi Kunpeng Pro 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-kunpeng.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi Kunpeng Pro 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-kunpeng.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
