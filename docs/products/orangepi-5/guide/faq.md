---
title: 常见问题 FAQ
description: Orange Pi 5 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi 5 常见问题 FAQ

以下问题针对 Orange Pi 5(RK3588S)。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后 HDMI 无画面

1. 确认使用 **Type-C 5V/4A** 电源,插在**右边那个 Type-C 电源口**。
2. 确认显示器输入源与 HDMI 线连接正确。
3. 确认 TF 卡镜像匹配 Orange Pi 5(不要用 5 Plus 的 RK3588 镜像)。
4. 连接[调试串口](/docs/products/orangepi-5/guide/serial-console)(1500000)查看启动日志。

## 启动反复重启 / 外设不稳定

多为供电问题:更换 5V/4A 电源和 Type-C 线;不要用 PD 充电器(不支持 PD 协商)或电脑 USB 口供电。详见[供电方式](/docs/products/orangepi-5/guide/power)。

## 找不到 Wi-Fi / 没有无线网络

Orange Pi 5 **没有板载 Wi-Fi/蓝牙**,需使用官方支持的 USB 无线网卡或无线模块。详见[无线与蓝牙](/docs/products/orangepi-5/guide/wireless)。

## 串口没有输出或乱码

- 使用 3.3V USB 转 TTL 模块,官方建议 **CH340**,不建议 CP2102 / PL2303。
- 波特率 **1500000**,流控 None。
- 接线:GND↔GND、RX↔TX、TX↔RX;可交换 TX/RX 再试。

## 支持 eMMC 吗?NVMe 怎么用?

Orange Pi 5 **没有 eMMC 接口**;支持 M.2 NVMe SSD 以及 SATA SSD 启动方案,官方手册提供 SPI Flash + NVMe SSD / SATA SSD / USB 存储的烧录方法,详见[镜像烧录](/docs/products/orangepi-5/guide/flashing)与[存储与启动介质](/docs/products/orangepi-5/guide/storage)。

## 指示灯分别代表什么?

- **红灯**:上电后常亮(硬件控制,软件无法关闭),表示已通电。
- **绿灯**:内核启动后闪烁(软件控制),可在 `/sys/class/leds/` 下调整触发方式。

## 40Pin 扩展口在哪里?

Orange Pi 5 是 **26Pin** 排针(不是 40Pin),支持 UART、PWM、I2C、SPI、CAN、GPIO。不要照搬其他型号的 40Pin 引脚表;详见[GPIO 与排针](/docs/products/orangepi-5/guide/gpio)。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/orangepi-5/guide/login)。

:::note
仍无法解决时,请携带型号(Orange Pi 5)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
