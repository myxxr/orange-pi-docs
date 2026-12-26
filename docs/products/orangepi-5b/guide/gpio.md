---
title: GPIO 与排针
description: Orange Pi 5B 排针说明、wiringOP 与 5V 引脚供电注意事项。
slug: gpio
sidebar_position: 7
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 5B GPIO 与排针

Orange Pi 5B 提供 26Pin 双排 2.54mm 扩展口,支持 DC 5V 与 3.3V 电源输出,可配置 UART、PWM、I2C、SPI、CAN、GPIO 等功能。

:::warning
**引脚定义以官方手册为准**:接线前请查阅 Orange Pi 5B 官方用户手册中的排针引脚图与复用表。GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线前请断电。
:::

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-5b.png')} alt="Orange Pi 5B 接口标注图" width="720" />

> 图为香橙派官网对应型号的**接口与元件标注图**(标注了 Type-C 电源、eMMC、网口等位置);26Pin 排针的完整复用功能表请查阅 Orange Pi 5B 官方用户手册。


## 特殊说明

- **26Pin 不是 40Pin**:Orange Pi 5B 的扩展口为 26Pin,不要套用 40Pin 的引脚表。

## wiringOP

官方 Linux 镜像一般已预装 wiringOP,可直接验证:

```bash
gpio readall
```

如需重新安装或更新,按官方手册「安装 wiringOP 的方法」操作(RK3588 平台通常使用 `next` 分支,具体以官方手册「安装 wiringOP 的方法」为准。):

```bash
sudo apt update
sudo apt install -y git
git clone https://github.com/orangepi-xunlong/wiringOP.git -b next
```

## 使用 5V 引脚供电

官方推荐 Type-C 5V@4A 供电。如确需通过 26Pin 的 5V 引脚供电,请使用 5V/4A 电源适配器与电源线,不要插到电脑 USB 口;红线接 **5V**,黑线接 **GND**,切勿接反;不稳定时换回 Type-C 供电。

## 参考资料

- 官方用户手册:官网 Orange Pi 5B 页面「服务与支持 / 资料下载」
- 通用排针与接线注意:[40Pin 引脚说明](/docs/hardware/gpio-pinout)
