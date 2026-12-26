---
title: GPIO 与排针
description: Orange Pi 4 Pro 的 40Pin 扩展接口概览、接线注意事项与 5V 引脚供电说明。
slug: gpio
sidebar_position: 16
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 4 Pro GPIO 与排针

Orange Pi 4 Pro 提供 **40Pin 功能扩展接口**,支持 GPIO、UART、I2C、SPI、PWM。

:::warning
**引脚定义以官方手册为准**:不同型号的 40Pin 引脚排列和复用功能并不相同,不要直接套用其他型号或树莓派的引脚表。接线前请查阅《Orange Pi 4 Pro 用户手册 v1.4》中的 40 pin 接口引脚说明(第 3.15 节)与开发板丝印。
:::

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-4-pro.webp')} alt="Orange Pi 4 Pro 引脚图" width="720" />

> 图为香橙派官网对应型号的引脚图(以图内标注的板卡版本为准,如 V1.x)。不同硬件版本的引脚定义可能不同,接线前请与手上开发板丝印及官方用户手册核对。

## 接口能力概览

| 能力 | 说明 |
| --- | --- |
| GPIO | 数字输入/输出,用于按键、LED、传感器等 |
| UART | 串口通信,外接串口模块或传感器 |
| I2C | 挂接 I2C 传感器、屏幕等 |
| SPI | 高速外设、SPI 屏幕、Flash 等 |
| PWM | 舵机、调光、蜂鸣器等需要占空比控制的场景 |

各功能对应的具体引脚号与复用配置,以官方手册中的引脚表为准。

## 接线注意

- **电平**:避免把 5V 信号直接接到 GPIO;外设与开发板的逻辑电平是否匹配,请按官方手册与原理图确认。
- **电流**:GPIO 不能直接驱动大电流负载(电机、大功率继电器等),需要使用驱动模块或外置电源并共地。
- **断电接线**:接线、拔线或更换外设前先断开 Type-C 电源。
- **共地**:外接独立供电的外设时,必须与开发板共地。

:::danger
**不要接错电源与地**:排针上的电源引脚与 5V 引脚位置请以官方手册和板面丝印为准。5V 与 GND 接反、或把 5V 接到信号引脚,可能立即损坏开发板或外设。
:::

## GPIO 软件操作

- Orange Pi 官方 Linux 镜像自带 Linux GPIO 子系统,可在 `/sys/class/gpio` 等方式进行基础控制。
- 如果需要使用 wiringOP / wiringOP-Python 等封装库、或特定型号的测试程序,**请先确认其已适配 Orange Pi 4 Pro(全志 A733)**,并按官方手册/官方资料中的说明安装与运行,不要直接使用其他型号的安装包。
- 需要查看引脚复用配置时,可参考官方手册中 40Pin 引脚说明与系统设备树。

## 使用 40Pin 的 5V 引脚供电

如需通过 40Pin 的 5V 引脚为开发板供电,必须使用 5V/3A 的电源适配器与对应线材,并确认红线接 5V、黑线接 GND,切勿接反。完整说明与风险提示见[使用 40 pin 接口 5V 引脚供电](/docs/products/orangepi-4-pro/guide/power-40pin-5v)。

## 下一步

- [供电方式](/docs/products/orangepi-4-pro/guide/power)
- [硬件规格](/docs/products/orangepi-4-pro/basics/hardware-specs)
- [常见问题 FAQ(4 Pro)](/docs/products/orangepi-4-pro/guide/faq)
