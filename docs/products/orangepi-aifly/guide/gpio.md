---
title: GPIO 与 40Pin 扩展
description: AIFLY 40Pin 引脚图（支持 ADC 与 PCM）及外设接线说明。
slug: gpio
sidebar_position: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 40Pin 扩展

AIFLY 板载 **40Pin** 扩展接口，除了常规的 GPIO、UART、I2C、SPI、PWM 外，还支持 **ADC**（模拟量采集）与 **PCM**（数字音频）功能，适合连接更多种类的传感器。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-aifly.webp')} alt="Orange Pi AIFLY 40Pin 引脚图" width="720" />

> 图来自香橙派官网 AIFLY 引脚图（图中标注 V1.2）。接线前请以图中具体针脚的复用标注为准。

## 特色功能：ADC 与 PCM

- **ADC（模数转换）**：可用于读取模拟电压型传感器（如电池电压分压检测、模拟量传感器）。使用前请确认 ADC 输入允许的最大电压范围，**不要把超过量程的电压直接接入 ADC 引脚**。
- **PCM 音频接口**：用于数字音频编解码芯片或数字麦克风/功放对接，与普通模拟 3.5mm 耳机口用途不同。
- **UART / I2C / SPI**：可外接飞控外设、IMU 姿态传感器、气压计或数传电台等机载模块，接线时务必共地。

## RTC 时钟接口

板载 **2Pin 纽扣电池接口**，用于连接 RTC 后备电池，在无网络、无卫星授时的机载环境中保持系统时钟连续。

:::warning
**无人机机载接线安全**：飞行振动环境下杜邦线容易松脱，调试完成后建议使用带锁扣的连接器或热缩管/胶固定线束。插拔任何传感器或接线前请先断开 5V 电源。
:::
