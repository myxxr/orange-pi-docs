---
title: GPIO 与 40Pin 扩展
description: AIpro 20T 40Pin 引脚图、复用功能与接线注意事项。
slug: gpio
sidebar_position: 5
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 40Pin 扩展

AIpro 20T 提供 **40Pin** 扩展口，可配置为 GPIO、UART、I2C、SPI、PWM 等外设接口。板上的 40Pin 上还包含可复用的 `uart0` 调试串口信号。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-aipro-20t.png')} alt="Orange Pi AIpro 20T 40Pin 引脚图" width="720" />

> 图片来自香橙派官网对应型号引脚图（图示版本 V1.x），使用前请对照实物丝印。

## 使用注意事项

- **uart0 复用**：40Pin 上的 uart0 引脚默认用于调试串口输出。如果要把它当普通 UART 接传感器，需要先停止串口控制台服务（getty）并注意与 Type-C 调试串口的冲突。
- **电平与供电**：信号引脚按 **3.3V** 逻辑电平连接；40Pin 上的 5V 引脚不要反接给主板作为唯一电源（主板标准输入是 Type-C PD 20V 65W）。
- **接线前断电**：插拔排线或接线到传感器时请先拔掉电源，避免短路烧坏 SoC 引脚。

## 外设与 I2C/SPI 检查命令

进入系统后可用标准 Linux 工具确认外设控制器是否已启用：

```bash title="查看 I2C 与 SPI 设备节点"
ls /dev/i2c* /dev/spidev* 2>/dev/null
```

若节点不存在，说明对应引脚当前复用为 GPIO 或未在设备树使能，需结合设备树配置修改。
