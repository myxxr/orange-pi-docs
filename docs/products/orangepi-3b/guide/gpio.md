---
title: GPIO 与排针
description: Orange Pi 3B 40Pin 排针说明、wiringOP 与 5V 引脚供电注意事项。
slug: gpio
sidebar_position: 7
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 3B GPIO 与排针

Orange Pi 3B 提供 **40Pin** 功能扩展排针,支持 GPIO、UART、I2C、SPI、PWM。

:::warning
**引脚定义以官方图为准**:不同型号、不同板卡版本的排针定义可能不同,接线前请查阅 Orange Pi 3B 官方用户手册中的 40Pin 引脚图与复用功能表。GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线前请断电。
:::

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-3b.png')} alt="Orange Pi 3B 引脚图" width="720" />

> 图为香橙派官网对应型号的引脚图(以图内标注的板卡版本为准,如 V1.x)。不同硬件版本的引脚定义可能不同,接线前请与手上开发板丝印及官方用户手册核对。

## wiringOP

官方 Linux 镜像一般已预装 wiringOP,可直接验证:

```bash
gpio readall
```

重新安装或更新时,官方手册使用 `next` 分支:

```bash
sudo apt update
sudo apt install -y git
git clone https://github.com/orangepi-xunlong/wiringOP.git -b next
```

编译安装步骤以官方手册「安装 wiringOP 的方法」为准。wiringOP-Python 提供 40Pin GPIO、SPI、I2C、UART 等测试示例。

## PWM 说明

Orange Pi 3B 可使用 `PWM15_IR_M1` 和 `PWM11_IR_M1` 两路 PWM,对应的 wPi 序号分别为 `2` 和 `21`(以手册的引脚图与表格为准)。使用 wiringOP 的 `gpio` 命令可将对应引脚设置为 PWM 模式。

## 使用 40Pin 的 5V 引脚供电

官方**推荐使用 Type-C 5V/3A 供电**。如果确实要通过 40Pin 的 5V 引脚供电:

- 使用能提供 5V/3A 的电源适配器与电源线,不要插到电脑 USB 口供电。
- 红色线接 40Pin 的 **5V** 引脚,黑色线接 **GND**,切勿接反。
- 若出现不稳定,请换回 Type-C 电源供电。

:::warning
40Pin 的 5V 引脚和 GND 引脚位置请以开发板丝印与官方手册图为准。接反或电压不符可能损坏开发板与电源。
:::

## 引脚资料

- 官方用户手册:Orange Pi 3B 页面「服务与支持 / 资料下载」(含 40Pin 引脚图表)
- 官方 Wiki:[orangepi.cn/orangepiwiki](http://www.orangepi.cn/orangepiwiki/)
