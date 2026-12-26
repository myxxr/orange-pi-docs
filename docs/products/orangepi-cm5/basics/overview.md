---
title: Orange Pi CM5
description: Orange Pi CM5 核心板与 CM5 Base 底板的介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi CM5

<img src={useBaseUrl('/img/products/orangepi-cm5.png')} alt="Orange Pi CM5 核心板" width="520" />

Orange Pi CM5 是香橙派推出的核心板(Compute Module),基于瑞芯微 RK3588S 八核处理器,集成 6 TOPS NPU 与 ARM Mali-G610 GPU。核心板通过 3 个 100Pin 板对板连接器引出显示、摄像头、USB、PCIe/SATA 与多种低速外设接口,可搭配官方 CM5 Base 底板开发,也可集成到终端产品中。

完整参数表见[硬件规格](/docs/products/orangepi-cm5/basics/hardware-specs)。

## 核心特性

- **主控芯片**: Rockchip RK3588S(8nm LP 制程)
- **CPU**: 8 核 64 位,4×Cortex-A76(2.4GHz)+ 4×Cortex-A55(1.8GHz)
- **GPU**: ARM Mali-G610,支持 OpenGL ES1.1/2.0/3.2、OpenCL 2.2、Vulkan 1.2
- **NPU**: 6 TOPS,支持 INT4/INT8/INT16 混合运算
- **内存**: LPDDR4/4X/5,2GB / 4GB / 8GB / 16GB / 32GB(以官方参数页与所购版本为准)
- **存储**: 板载 eMMC 32GB / 64GB / 128GB / 256GB
- **核心板尺寸**: 55mm × 40mm × 1.6mm
- **核心板供电**: 输入 DC 5V(Max 1800mA);输出 DC 3.3V(Max 600mA)与 DC 1.8V(Max 600mA)
- **无线扩展**: 支持 SDIO 3.0 扩展 Wi-Fi 5 + BT 5.0(BLE,需底板支持,如 CM5 平板底板)

## 核心板与底板

| 部分 | 说明 |
| --- | --- |
| CM5 核心板 | 55×40mm,3×100Pin 板对板连接器(DF40C-100DP-0.4V(51)),引出 HDMI 2.1 / eDP、MIPI DSI/CSI、USB、SATA/PCIe、SDIO/RGMII 与 I2C/UART/SPI/CAN/PWM/GPIO 等 |
| CM5 Base 底板 | 90×66mm,板载 2×2.5G 网口 + 1×千兆网口、HDMI 2.1(8K@60Hz)、4×MIPI CSI、USB3.1 + USB2.0、12Pin FPC 扩展、ADC、红外、RTC、风扇与 3Pin 调试串口 |
| CM5 平板底板 | 官方另有 CM5 平板底板,板载 Wi-Fi 5 + BT 5.0(BLE),可搭配 CM5 核心板使用 |

<img src={useBaseUrl('/img/docs/cm5/baseboard-ports.png')} alt="Orange Pi CM5 Base 底板接口标注图" width="720" />

> 图为官方手册中的 CM5 Base 底板接口标注图,引脚与接口位置以实物丝印和官方用户手册为准。

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi CM5 硬件规格](/docs/products/orangepi-cm5/basics/hardware-specs) | 核心板与 CM5 Base 底板的完整参数表 |
| [快速上手](/docs/products/orangepi-cm5/guide/quick-start) | 配件、烧录、首次启动、登录与指示灯 |
| [镜像烧录](/docs/products/orangepi-cm5/guide/flashing) | TF 卡 / eMMC 与 Android 镜像烧录方式 |
| [调试串口](/docs/products/orangepi-cm5/guide/serial-console) | 3Pin 调试串口接线与 1500000 波特率连接方法 |
| [网络配置](/docs/products/orangepi-cm5/guide/network) | 双 2.5G + 千兆网口、Wi-Fi 扩展、静态 IP 与 SSH |
| [GPIO 与扩展接口](/docs/products/orangepi-cm5/guide/gpio) | 12Pin FPC 扩展接口与 ADC 说明 |
| [供电方式](/docs/products/orangepi-cm5/guide/power) | Type-C 5V@4A/5V@5A 供电与排针/接口注意事项 |
| [下载镜像与资料](/docs/products/orangepi-cm5/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi CM5 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-CM5.html)
- **官网参数页**：[Orange Pi CM5 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-CM5.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi CM5 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-CM5.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
