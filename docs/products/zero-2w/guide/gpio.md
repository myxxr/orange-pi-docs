---
title: GPIO 与排针
description: Orange Pi Zero 2W 的 40Pin / 24Pin 扩展接口与 GPIO 使用注意事项。
slug: gpio
sidebar_position: 7
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi Zero 2W GPIO 与排针

Orange Pi Zero 2W 提供 **40Pin** 功能扩展接口(GPIO、UART、I2C、SPI、PWM)与 **24Pin** 扩展接口(配合 24Pin 扩展板使用)。

:::warning
**40Pin 排针默认未焊接**:官方 Wiki 说明,40Pin 接口上的排针默认不焊,需要自己焊接后才能使用。焊接时注意温度与焊点,避免短路。40Pin 引脚定义以官方手册/丝印为准;GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线前断电。
:::

## 官方引脚图

<img src={useBaseUrl('/img/docs/pinout/zero-2w.png')} alt="Orange Pi Zero 2W 引脚图" width="720" />

> 图为香橙派官网对应型号的引脚图(以图内标注的板卡版本为准,如 V1.x)。不同硬件版本的引脚定义可能不同,接线前请与手上开发板丝印及官方用户手册核对。

## 24Pin 扩展接口

通过 24Pin 扩展板可以扩展:

- USB 2.0 ×2
- 100M 以太网接口
- 红外接收
- 音频输出
- TV-OUT 视频输出
- 电源按键、用户自定义按键 ×2

扩展板通过排线连接开发板 24Pin 接口;插拔前请断电并注意方向。

## 40Pin 扩展口

- 支持 GPIO、UART、I2C、SPI、PWM。
- 排针需自行焊接;引脚序号与复用功能以官方手册与开发板丝印为准。

## wiringOP

官方 Linux 镜像通常预装 wiringOP,可执行 `gpio readall` 验证;如需重新安装,请按官方手册「安装 wiringOP 的方法」操作(H618 平台通常使用 `next` 分支,以手册为准):

```bash
sudo apt update
sudo apt install -y git
git clone https://github.com/orangepi-xunlong/wiringOP.git -b next
```

## 使用 40Pin 的 5V 引脚供电

官方推荐使用 Type-C 5V/2A 供电。如确需通过 40Pin 的 5V 引脚供电,请使用 5V/2A 电源适配器,红色线接 5V、黑色线接 GND,切勿接反;不稳定时换回 Type-C 供电。5V/GND 引脚位置以官方手册为准。

## 参考资料

- 官方用户手册:官网 Orange Pi Zero 2W 页面「服务与支持 / 资料下载」
- 通用排针与接线注意:[40Pin 引脚说明](/docs/hardware/gpio-pinout)
