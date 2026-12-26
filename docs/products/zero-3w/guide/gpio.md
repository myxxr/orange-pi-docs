---
title: GPIO 与扩展接口
description: Orange Pi Zero 3W 的 40Pin 扩展接口、PCIe 3.0 FPC 与官方引脚图。
slug: gpio
sidebar_position: 5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi Zero 3W GPIO 与扩展接口

Orange Pi Zero 3W 提供 40Pin 功能扩展接口与 1 个 PCIe 3.0 1-Lane FPC 插座,另有 2 个 4-lane MIPI CSI 摄像头接口。

## 接口概览

| 接口 | 说明 |
| --- | --- |
| 40Pin 扩展接口 | 支持 GPIO、UART、I2C、SPI、PWM |
| PCIe 3.0 FPC | 1×PCIe 3.0 1-Lane FPC 插座,可扩展高速外设 |
| MIPI CSI | 2×4-lane MIPI CSI 摄像头接口 |
| MIPI DSI | 1×4-lane MIPI-DSI 显示接口 |
| 风扇 | 2Pin 风扇接口 |

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/zero-3w.webp')} alt="Orange Pi Zero 3W 40Pin 引脚图" width="760" />

> 图为香橙派官网 Zero 3W 的 40Pin 引脚图;不同硬件版本引脚定义可能不同,接线前请与手上开发板丝印及官方用户手册核对。

:::warning
**电平与接线**:GPIO 逻辑电平与引脚复用以官方引脚图和用户手册为准,不要把 5V 直接接到 GPIO;接线前请断开电源,避免带电插拔排线。
:::

## 参考资料

- [Orange Pi Zero 3W 产品页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-Zero-3W.html)
- [Orange Pi Zero 3W 硬件规格](/docs/products/zero-3w/basics/hardware-specs)
- [快速上手](/docs/products/zero-3w/guide/quick-start)
