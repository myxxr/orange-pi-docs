---
title: GPIO 与 26Pin 排针
description: RV2 26Pin 排针功能、官方引脚图与 5V 引脚供电说明。
slug: gpio
sidebar_position: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 26Pin 排针

RV2 提供 **26Pin** 双排扩展接口（不是 40Pin），支持 GPIO、UART、I2C、SPI、PWM 等外设功能。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-rv2.png')} alt="Orange Pi RV2 26Pin 引脚图" width="720" />

> 图来自香橙派官网 RV2 引脚图（图示版本 V1.1）。26Pin 引脚号与 40Pin 板卡不通用。

## 使用注意事项

- **26Pin 与 40Pin 不同**：排针长度和针位定义与 40Pin 开发板不一致，外接模块前先对照上图确认针号、电压和复用功能。
- **调试串口独立**：RV2 有独立的 **3Pin** 调试串口，接线时不要把 26Pin 上的普通 UART 和调试串口搞混。
- **接线断电**：连接传感器或杜邦线前请先关闭电源，避免短路。

## 通过 26Pin 5V 引脚供电（备选）

官方推荐用 **5V/5A Type-C** 供电。若确需通过 26Pin 中的 5V 引脚给开发板供电，手册提示：

1. 使用合适的 USB 转 5V 电源线（如 USB-A 转杜邦线的专用电源线）与足功率适配器。
2. 5V 接 26Pin 的 `5V` 针脚，GND 接 `GND` 针脚，**切勿接反**。
3. 若出现运行不稳定，**请换回 Type-C 电源供电**。

另外板载还有一个 2Pin 排针可作为 5V 电源输出（最大 5V/1A），可用于接风扇等低功率负载，注意其是输出而非主供电输入。
