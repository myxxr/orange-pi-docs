---
title: GPIO 与 26Pin 扩展
description: Orange Pi O1 的 26Pin 排针定义、引脚图与扩展注意。
slug: gpio
sidebar_position: 3
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 26Pin 扩展

Orange Pi O1 的扩展排针是 **26Pin**（参数表：`26PIN 功能扩展接口`），支持 **GPIO、UART、I2C、SPI、PWM**——不是常见的 40Pin，请勿直接套用 40Pin 定义。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-o1.webp')} alt="Orange Pi O1 26Pin 引脚图" width="720" />

> 图片取自香橙派官网 Orange Pi O1 引脚图（图中丝印 V1.2）。图内包含 26Pin 排针复用表，底部左侧还画出了板上小型调试/连接座的引脚定义。

## 26Pin 使用注意事项

- **核对针脚数量**：26Pin 只有两排共 26 个针脚，接线时以排针第 1 脚标识（三角形或白点）为基准。
- **UART 复用**：图中部分针脚支持多组 UART（如 UTX/URX 复用信号），使用前需确认系统内该 UART 节点未被占用。
- **PWM 控制**：可用 PWM 引脚控制风扇转速或舵机，但驱动风扇功率回路时要用 MOSFET 驱动板，不要直接从 GPIO 引脚抽大电流。

## 板载音频与按键接口

除 26Pin 外，板上还有专用的小型连接座：
- **2Pin 立式接线座喇叭输出**：接无源喇叭输出音频（不是耳机信号输出）。
- **驻极咪头音频输入**：板载驻极体麦克风输入通道，可用于语音采集。
- **开关机键 / RESET 键**：用于电源控制与系统复位。

接线前请断电操作，GPIO 信号电压以 3.3V 逻辑为准。
