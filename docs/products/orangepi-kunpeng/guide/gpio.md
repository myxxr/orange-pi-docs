---
title: GPIO 与 40Pin 扩展
description: Kunpeng Pro 40Pin 排针功能（含 I2S）、引脚图与设备节点。
slug: gpio
sidebar_position: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# GPIO 与 40Pin 扩展

Kunpeng Pro 提供 **40Pin** 扩展接口，支持 GPIO、UART、I2C、SPI、**I2S**、PWM 等功能——相比 AIpro 8T，官方参数表中额外列出了 **I2S** 支持。

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-kunpeng.png')} alt="Orange Pi Kunpeng Pro 40Pin 引脚图" width="720" />

> 图来自官网 Kunpeng Pro 引脚图（标注 V1.1）。v1.2 版本使用 M.2 扩展 MSOC 时互不影响，但接 40Pin 外设前仍请核对丝印。

## 设备节点与测试参考

手册中的外设测试章节给出了部分已适配的设备节点，例如：
- **I2C**：手册测试中出现了 `/dev/i2c-6`、`/dev/i2c-7` 等节点。
- **UART**：除默认调试用的 `uart0`（40Pin 8/10 脚）外，手册串口测试示例中使用了 40Pin **11 号（RX）与 36 号（TX）** 引脚作为另一路 UART 收发测试（具体 UART 编号以手册当前章节与引脚图为准）。

使用前建议先查看内核已注册的节点：

```bash title="查看 I2C / SPI / 串口节点"
ls /dev/i2c-* /dev/spidev* /dev/ttyAMA* /dev/ttyS* 2>/dev/null
```

## wiringOP 与接线注意

- 手册包含 wiringOP 的安装使用方法（`3.12 wiringOP 的安装使用方法`），请按手册指定的仓库与编译参数安装，不要混用其他平台的 wiringOP 配置。
- GPIO 信号请按 **3.3V** 电平设计电路，不要把 5V 直接输入 GPIO。
- 接线前断电；改动设备树复用配置（如把调试 uart0 改成普通 UART）后需要重启并避免与串口控制台冲突。
