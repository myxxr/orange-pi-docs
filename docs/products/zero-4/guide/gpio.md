---
title: GPIO 与扩展接口
description: Orange Pi Zero 4 的 26Pin / 13Pin / 16Pin FPC 扩展接口与官方引脚图。
slug: gpio
sidebar_position: 5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi Zero 4 GPIO 与扩展接口

Orange Pi Zero 4 提供 26Pin 与 13Pin 通用扩展接口、16Pin FPC 高速扩展接口,以及 2 个 22Pin MIPI CSI 摄像头 FPC 接口。

## 接口概览

| 接口 | 说明 |
| --- | --- |
| 26Pin 扩展接口 | 支持 I2C、UART、PWM、SPI、GPIO |
| 13Pin 扩展接口 | 支持 USB2.0、I2C、UART、PWM、I2S(数字音频输入/输出)、TWI 数字 MIC、红外接收、GPIO |
| 16Pin FPC | 支持 PCIe 3.0 & USB 3.1 |
| 摄像头接口 | 2×22Pin FPC(MIPI CSI 4-Lane) |
| 风扇接口 | 2Pin |

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/zero-4.webp')} alt="Orange Pi Zero 4 引脚图" width="760" />

> 图为香橙派官网 Zero 4 的引脚图;不同硬件版本引脚定义可能不同,接线前请与手上开发板丝印及官方用户手册核对。

:::warning
**电平与接线**:GPIO 逻辑电平与引脚复用以官方引脚图和用户手册为准,不要把 5V 直接接到 GPIO;接线前请断开电源,避免带电插拔 FPC 排线。
:::

## 参考资料

- [Orange Pi Zero 4 产品页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-Zero-4.html)
- [Orange Pi Zero 4 硬件规格](/docs/products/zero-4/basics/hardware-specs)
- [快速上手](/docs/products/zero-4/guide/quick-start)
