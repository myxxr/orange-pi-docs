---
title: GPIO 与排针
description: Orange Pi Zero 3 的 26Pin / 13Pin 接口、wiringOP 与 5V 引脚供电注意事项。
slug: gpio
sidebar_position: 7
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi Zero 3 GPIO 与排针

Orange Pi Zero 3 提供 **26Pin** 与 **13Pin** 两组扩展接口:

- **26Pin**:I2C×1、SPI×1、UART×1 以及多个 GPIO
- **13Pin**:USB 2.0 HOST×2、TV-OUT、LINE OUT、IR-RX 以及 3 个 GPIO(配合 13Pin 扩展板使用)

:::warning
**引脚定义以官方图为准**:26Pin / 13Pin 的引脚序号与复用功能请查阅 Orange Pi Zero 3 官方用户手册中的引脚图与表格。GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线、插拔扩展板前请断电并注意方向。
:::

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/zero-3.png')} alt="Orange Pi Zero 3 引脚图" width="720" />

> 图为香橙派官网对应型号的引脚图(以图内标注的板卡版本为准,如 V1.x)。不同硬件版本的引脚定义可能不同,接线前请与手上开发板丝印及官方用户手册核对。

## 13Pin 扩展板注意

- 13Pin 扩展板是通用型号,可扩展 USB 2.0 HOST×2、TV-OUT、音频输出、红外接收。
- **官方明确说明:Zero 3 的 13Pin 接口不支持麦克风**,扩展板上的 MIC 在 Zero 3 上不可用。
- 13Pin 不接扩展板时,10~13 号引脚可作为普通 GPIO 使用。
- 插入扩展板时注意方向,不要插反。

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

官方手册说明:wiringOP 目前主要适配 GPIO 输入输出、高低电平与上下拉电阻设置,像硬件 PWM 这样的功能在 Zero 3 上不可用。wiringOP-Python 提供 26Pin GPIO、SPI、I2C、UART 测试示例。

## 使用 26Pin / 13Pin 的 5V 引脚供电

官方**推荐使用 Type-C 5V/2A(或 5V/3A)供电**。如果确实要通过 26Pin 或 13Pin 的 5V 引脚供电:

- 使用能提供 5V/2A 或 5V/3A 的电源适配器与电源线;不建议用电脑 USB 口供电(外设较多时会不稳定)。
- 红色线接 5V 引脚,黑色线接 GND,切勿接反。
- 若出现不稳定,请换回 Type-C 电源供电。

:::warning
5V 引脚和 GND 引脚位置请以开发板丝印与官方手册图为准。接反或电压不符可能损坏开发板与电源。
:::

## 引脚资料

- 官方用户手册:Orange Pi Zero 3 页面「服务与支持 / 资料下载」(含 26Pin / 13Pin 引脚图)
- 官方 Wiki:[orangepi.cn/orangepiwiki](http://www.orangepi.cn/orangepiwiki/)
