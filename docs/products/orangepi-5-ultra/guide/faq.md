---
title: 常见问题 FAQ
description: Orange Pi 5 Ultra 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi 5 Ultra 常见问题 FAQ

以下问题针对 Orange Pi 5 Ultra。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后显示接口无画面

1. 确认使用正确的 5V Type-C 电源(不要用高于 5V 的适配器或电脑 USB 口)。
2. 确认显示器输入源与线缆正确(按型号用 HDMI / Micro HDMI 等)。
3. 确认 TF 卡镜像匹配 Orange Pi 5 Ultra。
4. 连接[调试串口](/docs/products/orangepi-5-ultra/guide/serial-console)(1500000)查看启动日志。

## 启动反复重启 / 外设不稳定

多为供电不足:更换足功率 5V 电源与 Type-C 线。详见[供电方式](/docs/products/orangepi-5-ultra/guide/power)。

## 串口没有输出或乱码

Orange Pi 5 Ultra 的调试串口在 **40Pin 扩展口内**,按官方手册 40Pin 引脚图接线;使用 3.3V USB 转 TTL 模块,波特率 **1500000**,流控 None;无输出可交换 TX/RX 再试。

## HDMI 输入怎么用?

板上有 1 个 HDMI 2.0 输入口(最高 4K@60)和 1 个 HDMI 2.1 输出口(8K@60),请按丝印区分并配合对应软件使用。

## 找不到 Wi-Fi?

Orange Pi 5 Ultra 板载 Wi-Fi 6E + 蓝牙 5.3;先执行 `nmcli device status` 与 `rfkill list` 检查是否被禁用并确认天线连接。

## 40Pin 接外设没反应?

必须核对 Orange Pi 5 Ultra 官方 40Pin 引脚图;GPIO 为 3.3V 逻辑,不要接 5V 信号;详见 GPIO 与排针页面。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/orangepi-5-ultra/guide/login)。

:::note
仍无法解决时,请携带型号(Orange Pi 5 Ultra)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
