---
title: 常见问题 FAQ
description: Orange Pi 5 Plus 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi 5 Plus 常见问题 FAQ

以下问题针对 Orange Pi 5 Plus(RK3588)。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后 HDMI 无画面

1. 确认使用 **Type-C 5V/4A(5V/5A 亦可)** 电源,插在**网口旁边竖着的电源口**。
2. 确认显示器输入源与 HDMI 线连接正确;两个 HDMI 输出口都可尝试。
3. 确认 TF 卡已烧录且镜像匹配 Orange Pi 5 Plus。
4. 连接[调试串口](/docs/products/orangepi-5-plus/guide/serial-console)(1500000)查看启动日志。

## 启动反复重启 / 外设不稳定

多为供电问题:更换 5V/4A 电源和 Type-C 线;不要用 PD 充电器(不支持 PD 协商)或电脑 USB 口供电。外接设备较多时尤其需要足功率电源。详见[供电方式](/docs/products/orangepi-5-plus/guide/power)。

## 找不到 Wi-Fi / 没有无线网络

Orange Pi 5 Plus **没有板载 Wi-Fi/蓝牙**,需安装 M.2 E-KEY Wi-Fi 6/BT 模块或使用 USB 无线网卡。详见[无线与蓝牙](/docs/products/orangepi-5-plus/guide/wireless)。

## 串口没有输出或乱码

- 使用 3.3V USB 转 TTL 模块,官方建议 **CH340**,不建议 CP2102 / PL2303。
- 波特率 **1500000**,流控 None。
- 接线:GND↔GND、RX↔TX、TX↔RX;可交换 TX/RX 再试。

## eMMC / NVMe / Android 怎么烧录?

- Linux 可写入 TF 卡、eMMC 或 SPI Flash + NVMe SSD(多种工具,如 RKDevTool / dd / balenaEtcher)。
- Android 12 可写入 TF 卡、eMMC 或 SPI Flash + NVMe,需使用官方工具与 Android 镜像。
详见[镜像烧录](/docs/products/orangepi-5-plus/guide/flashing)。

## 指示灯分别代表什么?

- **红灯**:上电后常亮(硬件控制,软件无法关闭),表示已通电。
- **绿灯 / 蓝灯**:内核启动后闪烁(软件控制),可在 `/sys/class/leds/` 下调整触发方式;也可运行 `sudo orangepi-config`,在 System → Hardware 中关闭绿灯/蓝灯闪烁。

## 40Pin 接外设没反应?

- 确认使用 Orange Pi 5 Plus 官方 40Pin 引脚图(共 28 个 GPIO,均为 3.3V)。
- 不要用 5V 信号直接驱动 GPIO;不要用 GPIO 直接驱动大电流负载。
- 接线前断电;详见[GPIO 与排针](/docs/products/orangepi-5-plus/guide/gpio)。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/orangepi-5-plus/guide/login)。

:::note
仍无法解决时,请携带型号(Orange Pi 5 Plus)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
