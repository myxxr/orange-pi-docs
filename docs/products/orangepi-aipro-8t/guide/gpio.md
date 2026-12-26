---
title: GPIO 与 40Pin 扩展
description: AIpro 8T 40Pin 排针功能、wiringOP 安装与引脚图。
slug: gpio
sidebar_position: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 40Pin 扩展

AIpro 8T 板载 **40Pin** 扩展接口，支持 GPIO、UART、I2C、SPI、PWM 等功能。使用外设前请先核对官方引脚图，切勿混用其他型号的引脚编号。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-aipro-8t.png')} alt="Orange Pi AIpro 8T 40Pin 引脚图" width="720" />

> 图来自香橙派官网对应型号引脚图（图内丝印 V1.x）。接线前请与实物板卡版本核对。

## 引脚使用要点

- **调试串口 uart0**：TX 在 40Pin **8 号**引脚、RX 在 **10 号**引脚。使用它做普通串口通信时，注意不要同时插 Micro USB 调试串口（会占用 uart0）。
- **I2C / SPI / PWM**：具体通道与物理引脚号请按上方官方引脚图对照；I2C 接线需要共地（GND 对 GND）并使用 **3.3V** 逻辑电平。
- **供电引脚**：40Pin 上的 5V 引脚用于供电需谨慎，推荐始终用 Type-C PD 20V 电源给主板供电。

:::warning
**GPIO 电平**：外设信号线请按 3.3V 电平接入，不要直接把 5V 传感器信号线接 GPIO。接线、插拔杜邦线前请先关闭电源。
:::

## wiringOP

官方 Linux 镜像通常带有适配好的 wiringOP。手册中的编译配置里 `BOARD=orangepiaipro`，如需要自行编译，请使用昇腾板对应的源码与编译参数（以官方手册 wiringOP 章节为准），不要直接套用 Raspberry Pi 或其他 Orange Pi 分支的默认编译结果：

```bash title="查看 GPIO 状态(若系统已预装)"
gpio readall
```
