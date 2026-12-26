---
title: 常见问题 FAQ
description: Orange Pi 5 Pro 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi 5 Pro 常见问题 FAQ

以下问题针对 Orange Pi 5 Pro(RK3588S)。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后 HDMI 无画面

1. 确认使用 **Type-C 5V@5A** 电源,且电源只接 5V(不支持 PD 协商)。
2. 确认使用的是 HDMI 2.1 或 HDMI 2.0 输出口,显示器输入源正确。
3. 确认 TF 卡镜像匹配 Orange Pi 5 Pro(不要混用 5 Max / 5 Plus 的镜像)。
4. 连接[调试串口](/docs/products/orangepi-5-pro/guide/serial-console)(位于 40Pin,1500000)查看启动日志。

## 启动反复重启 / 外设不稳定

多为供电不足:更换 5V/5A 电源与质量好的 Type-C 线;不要用 PD 充电器或电脑 USB 口供电。详见[供电方式](/docs/products/orangepi-5-pro/guide/power)。

## 串口没有输出或乱码

- Orange Pi 5 Pro 的调试串口在 **40Pin 扩展口内**,不是独立的 3Pin 座,请按官方手册 40Pin 引脚图接线。
- 使用 3.3V USB 转 TTL 模块,波特率 **1500000**,流控 None。
- 接线 GND↔GND、RX↔TX、TX↔RX;无输出可交换 TX/RX 再试。

## PoE 不能供电?

Orange Pi 5 Pro 的千兆网口支持 PoE+,但**需要 PoE+ HAT**;请确认已安装 PoE+ HAT 且交换机/供电器支持 PoE+。否则请使用 Type-C 5V@5A 供电。

## 存储怎么选?eMMC 还是 SPI Flash?

板载 **eMMC 插座与 SPI Flash 二选一**,SPI Flash 默认空贴。M.2 M-KEY 支持 NVMe SSD 或 SATA SSD。详见[存储与启动介质](/docs/products/orangepi-5-pro/guide/storage)与[镜像烧录](/docs/products/orangepi-5-pro/guide/flashing)。

## 找不到 Wi-Fi?

Orange Pi 5 Pro **板载 Wi-Fi 5 + 蓝牙 5.0**。先执行 `nmcli device status`、`rfkill list`,确认无线未被禁用、天线连接正常;详见[无线与蓝牙](/docs/products/orangepi-5-pro/guide/wireless)。

## 40Pin 接外设没反应?

- 必须先核对 Orange Pi 5 Pro 官方 40Pin 引脚图;GPIO 为 3.3V 逻辑,不要接 5V 信号。
- 40Pin 内还包含调试 UART,使用时注意与外设引脚不冲突。
- 不要用 GPIO 直接驱动大电流负载;详见[GPIO 与排针](/docs/products/orangepi-5-pro/guide/gpio)。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/orangepi-5-pro/guide/login)。

:::note
仍无法解决时,请携带型号(Orange Pi 5 Pro)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
