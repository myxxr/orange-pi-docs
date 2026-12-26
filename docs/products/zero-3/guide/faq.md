---
title: 常见问题 FAQ
description: Orange Pi Zero 3 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi Zero 3 常见问题 FAQ

以下问题针对 Orange Pi Zero 3(全志 H618)。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后 Micro HDMI 无画面

1. 确认使用 **Micro HDMI** 转 HDMI 线,并选对显示器输入源。
2. 确认使用 Type-C **5V/2A(5V/3A 亦可)** 电源,不要用高于 5V 的适配器。
3. 确认 TF 卡镜像匹配 Orange Pi Zero 3。
4. 连接[调试串口](/docs/products/zero-3/guide/serial-console)(115200)查看启动日志。

## 没插 TF 卡,上电指示灯也亮?

这是正常现象:Zero 3 的 16MB SPI Flash 出厂自带微型 Linux 系统,U-Boot 阶段红灯亮、进入内核后绿灯闪烁。如果 SPI Flash 被清空,未插卡时灯就不亮。详见[存储与启动介质](/docs/products/zero-3/guide/storage)。

## Android 镜像怎么烧录?

- 只能在 **Windows** 下用 **PhoenixCard 4.2.8** 烧录,不能用 balenaEtcher / Win32Diskimager。
- Windows 需先安装 Microsoft Visual C++ 2008 Redistributable - x86。
- 仅支持写入 TF 卡(Zero 3 无 eMMC / NVMe)。
详见[镜像烧录](/docs/products/zero-3/guide/flashing)。

## 13Pin 扩展板麦克风不能用?

官方明确说明 Zero 3 的 13Pin 接口**不支持麦克风**,扩展板上的 MIC 在 Zero 3 上不可用;其他扩展功能(USB×2、TV-OUT、音频输出、红外)可用。详见[GPIO 与排针](/docs/products/zero-3/guide/gpio)。

## 串口没有输出或乱码

- 使用 3.3V USB 转 TTL 模块,波特率 **115200**,流控 None。
- 接线:GND↔GND、RX↔TX、TX↔RX;无输出时交换 TX/RX 再试。

## 找不到 Wi-Fi?

Zero 3 板载 Wi-Fi 5 + 蓝牙 5.0。先执行 `nmcli device status` 与 `rfkill list`,确认未被禁用;详见[无线与蓝牙](/docs/products/zero-3/guide/wireless)。

## 供电用 5V/2A 还是 5V/3A?

官方手册推荐 Type-C **5V/2A**,5V/3A 也可以;不要用高于 5V 的电源,外设较多时不要仅靠电脑 USB 口供电。详见[供电方式](/docs/products/zero-3/guide/power)。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/zero-3/guide/login)。

:::note
仍无法解决时,请携带型号(Orange Pi Zero 3)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
