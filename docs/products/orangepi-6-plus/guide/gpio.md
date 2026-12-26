---
title: GPIO 与 40Pin 扩展
description: Orange Pi 6 Plus 40Pin 引脚图、复用功能与接线注意。
slug: gpio
sidebar_position: 3
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 40Pin 扩展

Orange Pi 6 Plus 板载 **40Pin** 功能扩展接口，支持 GPIO、UART、I2C、SPI、PWM。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-6-plus.webp')} alt="Orange Pi 6 Plus 40Pin 引脚图" width="720" />

> 图来自香橙派官网 Orange Pi 6 Plus 引脚图（图内标注 V1.1）。不同硬件批次若引脚图更新，以官网最新版本和实物丝印为准。

## 功能使用建议

- **GPIO / PWM**：适合连接执行器、继电器模块（需光耦或驱动板隔离）与指示灯。
- **I2C / SPI**：连接传感器或工业采集模块时，确认模块电平兼容（3.3V 逻辑），必要时加电平转换器。
- **UART**：外接串口模块时交叉连接 TX/RX，并核对板载调试串口是否占用了同一 UART 通道。

:::warning
**接线安全**：40Pin 上有多个 GND 与电源针脚，插线前对照图中 `1` 脚与 `40` 脚位置，切勿把排针方向插反一圈导致电源短路。连接或改动接线前请拔掉 Type-C 电源线。
:::

## 引脚电平检测

使用万用表测电压时，黑表笔接板上任一 GND，红表笔测目标电源引脚，确认电压值后再连接精密传感器。
