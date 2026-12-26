---
title: GPIO 与排针
description: Orange Pi 3 Plus 的 40Pin 排针说明与接线注意事项。
slug: gpio
sidebar_position: 7
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 3 Plus GPIO 与排针

Orange Pi 3 Plus 提供 **40Pin** 功能扩展排针,支持 GPIO、UART、I2C、SPI、PWM。

:::warning
**引脚定义以官方手册为准**:不同型号的 40Pin 引脚排列与复用功能不同,不要套用 Orange Pi 3B 等其他型号的引脚表。接线前请查阅 Orange Pi 3 Plus 官方用户手册中的 40Pin 引脚图与复用功能表。GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线前请断电。
:::

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-3-plus.png')} alt="Orange Pi 3 Plus 引脚图" width="720" />

> 图为香橙派官网对应型号的引脚图(以图内标注的板卡版本为准,如 V1.x)。不同硬件版本的引脚定义可能不同,接线前请与手上开发板丝印及官方用户手册核对。

## 接口能力

| 能力 | 说明 |
| --- | --- |
| GPIO | 数字输入/输出 |
| UART | 串口通信 |
| I2C | 传感器、屏幕等外设 |
| SPI | 高速外设 |
| PWM | 需要占空比控制的场景 |

具体引脚号与复用配置以官方手册引脚表为准。通用排针说明见[40Pin 引脚说明](/docs/hardware/gpio-pinout)。

## GPIO 软件

官方 Linux 镜像通常可通过 `/sys/class/gpio` 等方式进行基础控制。若使用 wiringOP / wiringOP-Python,请先确认其已适配 Orange Pi 3 Plus(AMLogic S905D3)并按其官方说明安装,不要直接使用其他型号的安装包。

## 使用 40Pin 的 5V 引脚供电

官方推荐使用 **Type-C 5V/3A 供电**。如确需通过 40Pin 的 5V 与 GND 引脚供电,请使用 5V/3A 电源适配器,并严格区分 5V(红)与 GND(黑),切勿接反;出现不稳定时换回 Type-C 供电。

:::danger
5V 与 GND 引脚位置请以开发板丝印与官方手册为准。接反或电压高于 5V 可能损坏开发板与电源。
:::

## 参考资料

- 官方用户手册:官网 Orange Pi 3 Plus 页面「服务与支持 / 资料下载」
- 通用排针与接线注意:[40Pin 引脚说明](/docs/hardware/gpio-pinout)
