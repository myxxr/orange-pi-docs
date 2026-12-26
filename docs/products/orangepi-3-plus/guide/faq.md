---
title: 常见问题 FAQ
description: Orange Pi 3 Plus 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi 3 Plus 常见问题 FAQ

以下问题针对 Orange Pi 3 Plus(AMLogic S905D3)。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后 HDMI 无画面

1. 确认使用 **Type-C 5V/3A** 电源,不要用高于 5V 的适配器或电脑 USB 口供电。
2. 确认显示器输入源与 HDMI 线连接正确。
3. 确认 TF 卡镜像匹配 Orange Pi 3 Plus(不要用 3B 的 RK3566 镜像)。
4. 连接[调试串口](/docs/products/orangepi-3-plus/guide/serial-console)查看启动日志。

## 启动反复重启

多为供电不足:更换 5V/3A 电源与 Type-C 线。详见[供电方式](/docs/products/orangepi-3-plus/guide/power)。

## 串口没有输出或乱码

- 使用 3.3V USB 转 TTL 模块,接线 GND↔GND、RX↔TX、TX↔RX。
- 波特率与流控参数以官网 Orange Pi 3 Plus 用户手册为准;无输出时可交换 TX/RX 再试。

## 找不到 Wi-Fi?

Orange Pi 3 Plus 板载 Wi-Fi 5 + 蓝牙 5.0。先执行 `nmcli device status` 与 `rfkill list` 确认未被禁用;详见[无线与蓝牙](/docs/products/orangepi-3-plus/guide/wireless)。

## eMMC / SPI Flash 怎么烧录?

Orange Pi 3 Plus 的 eMMC(16–128GB)与 SPI Flash(128Mb)为**二选一**配置,具体烧录与切换方法请以官网用户手册为准,不要套用其他型号步骤。详见[存储与启动介质](/docs/products/orangepi-3-plus/guide/storage)。

## 40Pin 接外设没反应?

- 必须使用 Orange Pi 3 Plus 官方 40Pin 引脚图,不要套用 Orange Pi 3B 或其他型号的引脚表。
- GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线前断电。
- 如需使用 wiringOP 等库,请先确认其已适配 AMLogic S905D3 / Orange Pi 3 Plus。
- 详见[GPIO 与排针](/docs/products/orangepi-3-plus/guide/gpio)。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/orangepi-3-plus/guide/login)。

:::note
Orange Pi 3 Plus 的官方用户手册 PDF 未收录在当前资料库,涉及具体按键、波特率与烧录步骤时请以官网资料下载页的用户手册为准。仍无法解决时,请携带型号、镜像文件名、接线方式、现象与日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
