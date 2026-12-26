---
title: GPIO 与 40Pin 扩展
description: RV 40Pin 排针、30Pin CSI/DSI 连接器与官方引脚图。
slug: gpio
sidebar_position: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 40Pin 扩展

RV 提供 **40Pin** 扩展接口，支持 UART 串口、I2C 以及 GPIO，并引出 3.3V 和 5V 电源。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-rv.png')} alt="Orange Pi RV 40Pin 引脚图" width="720" />

> 图片来自香橙派官网 RV 引脚图（图示 V1.3）。RISC-V JH7110 的 GPIO 编号和复用方式与 ARM 板不同，软件中请勿照搬树莓派 GPIO 编号。

## 排针使用提示

- 40Pin 上的 UART 引脚可用于接串口模块，但要注意 **3Pin 调试串口**是独立引出的另一组接口，不要混接。
- I2C 外设接线需要 GND 共地，逻辑电平按 3.3V 设计。
- 40Pin 的 3V/5V 电源引脚可给小功率传感器供电，主板主供电仍走 Type-C 5V/4A。

## 摄像头与屏幕（30Pin 接口）

- 摄像头接口：**2-Lane CSI ×1，双排 30Pin** 连接器。
- MIPI DSI 屏幕接口：**2-Lane DSI ×1，双排 30Pin** 连接器。

:::warning
**排线规格与热插拔**：RV 的 CSI/DSI 是 **30Pin** 连接器，与常见的 15Pin/22Pin/24Pin 排线不通用。插拔排线或屏幕前请先拔掉 Type-C 电源，防止烧坏接口。
:::
