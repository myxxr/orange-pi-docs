---
title: GPIO 与 40Pin 扩展
description: Orange Pi 6 40Pin 排针功能与官方引脚图。
slug: gpio
sidebar_position: 3
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 40Pin 扩展

Orange Pi 6 板载 **40Pin** 扩展接口，支持 GPIO、UART、I2C、SPI、PWM 功能，适合接传感器、执行器与工业外设。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-6.webp')} alt="Orange Pi 6 40Pin 引脚图" width="720" />

> 图片取自香橙派官网 Orange Pi 6 引脚图（图中丝印 V1.1）。接线前请核对实物板卡版本号。

## 40Pin 功能说明

- **GPIO / PWM**：用于数字输入输出与舵机、灯光等控制。
- **UART**：40Pin 上引出的串口可用于外接 GPS、串口屏等模块（注意与板子预留的调试串口区分）。
- **I2C / SPI**：连接 OLED 屏幕、温湿度传感器、IMU 等总线器件，接线时务必共地（GND 对 GND）。

:::warning
**电平与接线安全**：连接外设前请查看引脚图中的电源电压标注（3.3V / 5V 位置），GPIO 信号按 3.3V 逻辑设计，不要把 5V 直接灌入 GPIO。插拔杜邦线前请先断开 Type-C 电源。
:::

## 系统内确认外设控制器

进入 Linux 系统后，可用以下命令检查内核当前暴露的总线节点：

```bash title="查看 I2C 与 SPI 节点"
ls /dev/i2c-* /dev/spidev* 2>/dev/null
```

如果目标总线没有节点出现，说明对应引脚当前复用为普通 GPIO 或需要在设备树（Device Tree）中启用对应控制器。此芯平台修改设备树的方法请以官方资料为准。
