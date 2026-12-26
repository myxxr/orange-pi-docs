---
title: GPIO 与排针
description: Orange Pi 3 LTS 排针说明、wiringOP 与 5V 引脚供电注意事项。
slug: gpio
sidebar_position: 7
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 3 LTS GPIO 与排针

Orange Pi 3 LTS 提供 26Pin 扩展接口,包含 1×I2C、1×SPI、1×UART 及多个 GPIO。

:::warning
**引脚定义以官方手册为准**:接线前请查阅 Orange Pi 3 LTS 官方用户手册中的排针引脚图与复用表。GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线前请断电。
:::

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/orangepi-3-lts.png')} alt="Orange Pi 3 LTS 引脚图" width="720" />

> 图为香橙派官网对应型号的引脚图(以图内标注的板卡版本为准)。不同硬件版本的引脚定义可能不同,接线前请与手上开发板丝印及官方用户手册核对。


## 特殊说明

- **26Pin 扩展口**:不要套用 40Pin 引脚表;引脚复用以官方手册与引脚图为准。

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

官方推荐 Type-C 5V/2A(5V/3A 亦可)供电。如确需通过 26Pin 的 5V 引脚供电,请使用 5V/2A 适配器与电源线,红线接 5V、黑线接 GND,切勿接反;不稳定时换回 Type-C 供电。

## 参考资料

- 官方用户手册:官网 Orange Pi 3 LTS 页面「服务与支持 / 资料下载」
- 通用排针与接线注意:[40Pin 引脚说明](/docs/hardware/gpio-pinout)
