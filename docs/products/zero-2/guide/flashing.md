---
title: 镜像烧录
description: Orange Pi Zero 2 的 TF 卡 / eMMC / SSD 与 Android 镜像烧录方式。
slug: flashing
sidebar_position: 4
---

# Orange Pi Zero 2 镜像烧录

本页归纳 Orange Pi Zero 2 支持的烧录方式。**具体界面与按键步骤请以官方用户手册原文为准**。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | 最常用,Linux 与 Android 镜像均写入 TF 卡启动 |


支持的镜像:Android 10 TV、Ubuntu、Debian 等,以官网下载页为准。

## 烧录工具

- **Windows**:balenaEtcher、RKDevTool(RK 平台,需配合 USB 驱动)、Win32Diskimager、PhoenixCard(Android,全志平台)
- **Ubuntu / Linux**:balenaEtcher、`dd` 命令

## 烧录 Linux 镜像到 TF 卡

1. 下载并解压镜像,得到 `.img` 文件。
2. 用 balenaEtcher 选择镜像与 TF 卡,Flash 并等待校验完成;Windows 也可按型号使用 RKDevTool 或 Win32Diskimager。
3. 烧录完成后安全弹出 TF 卡。

:::warning
烧录会清空目标介质。使用 RKDevTool 或 dd 前务必确认目标设备,避免误写电脑硬盘。
:::

## Android 10 TV

Android 镜像需在 Windows 下使用 **PhoenixCard 4.2.8** 烧录到 TF 卡,不能使用 balenaEtcher / Win32Diskimager;Windows 需先安装 Microsoft Visual C++ 2008 Redistributable - x86。具体步骤以官方手册为准。

## SPI Flash

板载 2MB SPI Flash 仅存放引导固件,不要随意擦写;系统运行在 TF 卡上。

## 参考资料

- 官方用户手册:官网 Orange Pi Zero 2 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 启动与登录:[快速上手](/docs/products/zero-2/guide/quick-start)
