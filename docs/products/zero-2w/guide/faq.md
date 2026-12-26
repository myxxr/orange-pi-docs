---
title: 常见问题 FAQ
description: Orange Pi Zero 2W 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi Zero 2W 常见问题 FAQ

以下问题针对 Orange Pi Zero 2W(全志 H618)。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后 Mini HDMI 无画面

1. 确认使用 **Mini HDMI** 转 HDMI 线,并选对显示器输入源。
2. 确认使用 Type-C **5V/2A(5V/3A 亦可)** 电源,不要用高于 5V 的适配器。
3. 确认 TF 卡镜像匹配 Zero 2W,并优先使用闪迪品牌 TF 卡。
4. 连接[调试串口](/docs/products/zero-2w/guide/serial-console)(115200)查看启动日志。

## 没插 TF 卡,绿灯也闪?

Zero 2W 的 16MB SPI Flash 出厂自带微型 Linux:未插 TF 卡上电时,红灯常亮、绿灯在内核启动后闪烁。如果 SPI Flash 被清空,未插卡时只会红灯常亮。详见[存储与启动介质](/docs/products/zero-2w/guide/storage)。

## 系统启动到一半卡住 / reboot 异常?

官方 Wiki 反馈非闪迪品牌 TF 卡可能导致启动卡住或 `reboot` 异常,更换闪迪 Class 10 TF 卡后解决。建议直接使用闪迪等品牌 TF 卡。

## Android 镜像怎么烧录?

- 只能在 **Windows** 下用 **PhoenixCard 4.2.8** 烧录,不能用 balenaEtcher / Win32Diskimager。
- Windows 需先安装 Microsoft Visual C++ 2008 Redistributable - x86。
- 仅支持写入 TF 卡(Zero 2W 无 eMMC / NVMe)。
详见[镜像烧录](/docs/products/zero-2w/guide/flashing)。

## 怎么接网线?没有网口啊

Zero 2W 没有板载 RJ45 网口,需要配合 **24Pin 扩展板**才有一路 100M 以太网;也可以直接用板载 Wi-Fi 5 联网。

## 串口没有输出或乱码

- 使用 3.3V USB 转 TTL 模块,波特率 **115200**,流控 None。
- 接线 GND↔GND、RX↔TX、TX↔RX;无输出可交换 TX/RX 再试。

## 40Pin 接外设没反应?

- **40Pin 排针默认未焊接**,需要先自行焊接排针才能接外设。
- 引脚定义以 Orange Pi Zero 2W 官方手册为准;GPIO 为 3.3V 逻辑,不要接 5V 信号。
- 详见[GPIO 与排针](/docs/products/zero-2w/guide/gpio)。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/zero-2w/guide/login)。

:::note
仍无法解决时,请携带型号(Orange Pi Zero 2W)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
