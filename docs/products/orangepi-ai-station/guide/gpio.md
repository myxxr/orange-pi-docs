---
title: GPIO 与 40Pin 扩展
description: AI Station 40Pin 扩展接口（I2C/SPI/PWM/GPIO/UART）与官方引脚图。
slug: gpio
sidebar_position: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 40Pin 扩展

AI Station 虽然定位是 AI 工作站，依然提供了一组 **40Pin** 扩展接口（参数表：`I2C、SPI、PWM、GPIO、UART`），可以连接工业传感器、执行器或外部控制模块，适合智慧工厂和智能农业控制场景。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-ai-station.webp')} alt="Orange Pi AI Station 40Pin 引脚图与调试串口" width="720" />

> 图片来自香橙派官网 AI Station 引脚图（图内标注 V1.5.1）。左下小图同时给出了 GND/RX/TX 调试串口的针脚顺序。

## 40Pin 功能说明

- **I2C / SPI**：接温湿度、压力等工业传感器或 ADC 采集芯片。从图中可以看到 40Pin 上引出了多路 I2C（SDA/SCL）与 SPI 复用信号。
- **UART**：支持多路串口收发（如 UTXD1/URXD1 等信号），接 RS485 模块时需外接 UART 转 RS485 转换器。
- **PWM / GPIO**：用于灯光、继电器、电机调速等控制（需外接驱动电路，不可直接从 GPIO 引脚驱动大功率负载）。

:::warning
**接线前确认电平与针脚**：使用图中 40Pin 引脚表时，请核对 1 号脚（图中右上角标有 `1` 的位置）以及 GND、3.3V、5V 位置，不要误把电源脚当成信号脚。接线或插拔杜邦线前请先关闭电源开关并拔掉 DC 12V 电源插头。
:::
