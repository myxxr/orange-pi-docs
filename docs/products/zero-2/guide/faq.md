---
title: 常见问题 FAQ
description: Orange Pi Zero 2 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi Zero 2 常见问题 FAQ

以下问题针对 Orange Pi Zero 2。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后显示接口无画面

1. 确认使用正确的 5V Type-C 电源(不要用高于 5V 的适配器或电脑 USB 口)。
2. 确认显示器输入源与线缆正确(按型号用 HDMI / Micro HDMI 等)。
3. 确认 TF 卡镜像匹配 Orange Pi Zero 2。
4. 连接[调试串口](/docs/products/zero-2/guide/serial-console)(115200)查看启动日志。

## 启动反复重启 / 外设不稳定

多为供电不足:更换足功率 5V 电源与 Type-C 线。详见[供电方式](/docs/products/zero-2/guide/power)。

## 串口没有输出或乱码

Orange Pi Zero 2 的调试串口为 3Pin(UART-TX/UART-RX/GND),使用 3.3V USB 转 TTL 模块,波特率 **115200**,流控 None;无输出可交换 TX/RX 再试。

## 指示灯怎么显示?

U-Boot 阶段绿灯灭、红灯亮;内核启动进入系统后绿灯亮、红灯灭。

## Android 镜像怎么烧录?

Zero 2 的 Android 10 TV 镜像需在 Windows 下使用 PhoenixCard 4.2.8 烧录到 TF 卡,不能使用 balenaEtcher / Win32Diskimager;详见镜像烧录页面。

## 有多少个 USB 口?

板载 1 个 USB 2.0 口;通过 13Pin 扩展板可再扩展 2 个 USB 2.0 HOST(共 3 个)。

## 13Pin 扩展板上的麦克风能用吗?

不能,Zero 2 的 13Pin 接口不含 MIC 功能;其他扩展(USB×2、TV-OUT、音频输出、红外)可用。

## 找不到 Wi-Fi?

板载双频 Wi-Fi 5 + 蓝牙 5.0;先执行 `nmcli device status` 与 `rfkill list` 确认未被禁用。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/zero-2/guide/login)。

:::note
仍无法解决时,请携带型号(Orange Pi Zero 2)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
