---
title: GPIO 与排针
description: Orange Pi 5 Ultra 排针说明、wiringOP 与 5V 引脚供电注意事项。
slug: gpio
sidebar_position: 7
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 5 Ultra GPIO 与排针

Orange Pi 5 Ultra 提供 2.54mm 双排 40Pin 扩展口,支持 DC 5V 与 3.3V 电源输出,可配置 UART、PWM、I2C、SPI、CAN、GPIO 等功能。

:::warning
**引脚定义以官方手册为准**:接线前请查阅 Orange Pi 5 Ultra 官方用户手册中的排针引脚图与复用表。GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线前请断电。
:::

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-5-ultra.png')} alt="Orange Pi 5 Ultra 40Pin 引脚图" width="720" />

> 图为香橙派官网对应型号的引脚图(以图内标注的板卡版本为准)。不同硬件版本的引脚定义可能不同,接线前请与手上开发板丝印及官方用户手册核对。


## 特殊说明

- **调试串口在 40Pin 内**:40Pin 中同时包含调试 UART,使用时注意不要与外设引脚冲突。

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

官方推荐 Type-C 5V 供电(5V@5A,手册也写 5V/4A 或 5V/5A)。如确需通过 40Pin 的 5V 引脚供电,请使用 5V/4A 以上(建议 5V/5A)电源适配器与电源线,不要插到电脑 USB 口;红线接 40Pin 的 **5V**,黑线接 **GND**,切勿接反;不稳定时换回 Type-C 供电。

## 参考资料

- 官方用户手册:官网 Orange Pi 5 Ultra 页面「服务与支持 / 资料下载」
- 通用排针与接线注意:[40Pin 引脚说明](/docs/hardware/gpio-pinout)
