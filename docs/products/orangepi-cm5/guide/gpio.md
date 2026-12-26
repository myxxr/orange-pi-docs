---
title: GPIO 与扩展接口
description: Orange Pi CM5 Base 的 12Pin FPC 扩展接口、ADC 与引脚使用注意事项。
slug: gpio
sidebar_position: 5
---

# Orange Pi CM5 GPIO 与扩展接口

Orange Pi CM5 Base 底板没有传统的 40Pin 排针,而是提供 **12Pin FPC 扩展接口**与 **4Pin ADC 接口**;核心板的更多外设信号通过 3×100Pin 板对板连接器引出。

## 12Pin FPC 扩展接口

| 项目 | 说明 |
| --- | --- |
| 接口形式 | 12Pin FPC 插座,Pitch 0.5mm |
| 支持功能 | UART、PWM、I2C、SPI、CAN、GPIO 等 |
| 引脚定义 | 以官方用户手册 v1.3 与底板原理图为准 |

## ADC 接口

| 项目 | 说明 |
| --- | --- |
| 接口形式 | 4Pin 单排插针,Pitch 2.54mm |
| 通道 | 2 路 ADC 输入 |
| 最大输入电压 | 1.8V |
| 分辨率 | 12Bit |

## 核心板引出的 GPIO 相关信号

CM5 核心板通过 3×100Pin 连接器引出 SDIO 3.0 / RGMII、I2C、I2S、UART、SPI、CAN、PWM、PDM、GPIO 等信号;使用核心板自行设计底板时,请参考官方核心板规格与手册。

:::warning
**电平与接线**:ADC 最大输入 1.8V,GPIO 逻辑电平与引脚复用以官方手册与原理图为准;不要把 5V 直接接到 GPIO/ADC。接线前请断开电源,避免带电插拔 FPC 排线。
:::

## 参考资料

- 官方用户手册:《Orange Pi CM5 Base 底板 + 核心板 用户手册 v1.3》— 官网 CM5 页面「服务与支持 / 资料下载」
- [Orange Pi CM5 硬件规格](/docs/products/orangepi-cm5/basics/hardware-specs)
- [快速上手](/docs/products/orangepi-cm5/guide/quick-start)
