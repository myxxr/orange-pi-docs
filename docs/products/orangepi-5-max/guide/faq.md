---
title: 常见问题 FAQ
description: Orange Pi 5 Max 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi 5 Max 常见问题 FAQ

以下问题针对 Orange Pi 5 Max(RK3588)。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后 HDMI 无画面

1. 确认使用足功率 Type-C **5V** 电源(参数页 5V@5A,手册部分章节写 5V/4A),不要用 PD 充电器或电脑 USB 口供电。
2. 确认连接的是 HDMI 输出口,显示器输入源正确。
3. 确认 TF 卡镜像匹配 Orange Pi 5 Max(不要混用 5 Pro / 5 Plus 的镜像)。
4. 连接[调试串口](/docs/products/orangepi-5-max/guide/serial-console)(在 40Pin 中,1500000)查看启动日志。

## 启动反复重启 / 高负载掉电

多为供电不足:更换 5V/5A(至少 5V/4A)电源与品质良好的 Type-C 线。详见[供电方式](/docs/products/orangepi-5-max/guide/power)。

## 串口没有输出或乱码

- Orange Pi 5 Max 的调试串口在 **40Pin 扩展口内**,按官方手册 40Pin 引脚图接线。
- 使用 3.3V USB 转 TTL 模块,波特率 **1500000**,流控 None。
- 接线 GND↔GND、RX↔TX、TX↔RX;无输出可交换 TX/RX 再试。

## 找不到 Wi-Fi?

Orange Pi 5 Max **板载 Wi-Fi 6E + 蓝牙 5.3**。先执行 `nmcli device status`、`rfkill list` 检查是否被禁用并确认天线连接;详见[无线与蓝牙](/docs/products/orangepi-5-max/guide/wireless)。

## 存储怎么选?eMMC 还是 NVMe?

- eMMC 插座(默认)或板载 eMMC(可定制),二选一,支持 32/64/128/256GB。
- M.2 M-KEY 支持 NVMe SSD(PCIe 3.0 4-Lane)。
- 详见[存储与启动介质](/docs/products/orangepi-5-max/guide/storage)与[镜像烧录](/docs/products/orangepi-5-max/guide/flashing)。

## 40Pin 接外设没反应?

- 必须先核对 Orange Pi 5 Max 官方 40Pin 引脚图;GPIO 为 3.3V 逻辑,不要接 5V 信号。
- 40Pin 内包含调试 UART,注意引脚不要冲突。
- 详见[GPIO 与排针](/docs/products/orangepi-5-max/guide/gpio)。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/orangepi-5-max/guide/login)。

:::note
仍无法解决时,请携带型号(Orange Pi 5 Max)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
