---
title: GPIO 与排针
description: Orange Pi Zero 2 排针说明、wiringOP 与 5V 引脚供电注意事项。
slug: gpio
sidebar_position: 7
---

# Orange Pi Zero 2 GPIO 与排针

Orange Pi Zero 2 提供 26Pin 扩展口(I2C×1、SPI×1、UART×1、多个 GPIO)与 13Pin 扩展口(USB 2.0 HOST×2、TV-OUT、LINE OUT、IR-RX、3 个 GPIO)。

:::warning
**引脚定义以官方手册为准**:接线前请查阅 Orange Pi Zero 2 官方用户手册中的排针引脚图与复用表。GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线前请断电。
:::

## 官方引脚图

Orange Pi Zero 2 的引脚图请查阅官方用户手册或官网资料下载页中的引脚定义;26Pin 与 13Pin 排针请勿混用其他型号的定义。


## 特殊说明

- **13Pin 扩展板的 MIC 不可用**:Zero 2 的 13Pin 接口不含麦克风功能。
- **26Pin 不是 40Pin**:不要套用其他型号的 40Pin 引脚表;13Pin 与 26Pin 定义以官方手册为准。

## wiringOP

官方 Linux 镜像一般已预装 wiringOP,可直接验证:

```bash
gpio readall
```

如需重新安装或更新,按官方手册「安装 wiringOP 的方法」操作(按官方手册「安装 wiringOP 的方法」操作;不同系统镜像适配情况以手册为准。):

```bash
sudo apt update
sudo apt install -y git
git clone https://github.com/orangepi-xunlong/wiringOP.git -b next
```

## 使用 5V 引脚供电

官方推荐 Type-C 5V/2A(5V/3A 亦可)供电。如确需通过 26Pin/13Pin 的 5V 引脚供电,请使用 5V/2A 适配器与电源线,红线接 5V、黑线接 GND,切勿接反;不稳定时换回 Type-C 供电。

## 参考资料

- 官方用户手册:官网 Orange Pi Zero 2 页面「服务与支持 / 资料下载」
- 通用排针与接线注意:[40Pin 引脚说明](/docs/hardware/gpio-pinout)
