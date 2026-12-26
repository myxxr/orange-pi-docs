---
title: 镜像烧录
description: Orange Pi 5B 的 TF 卡 / eMMC / SSD 与 Android 镜像烧录方式。
slug: flashing
sidebar_position: 4
---

# Orange Pi 5B 镜像烧录

本页归纳 Orange Pi 5B 支持的烧录方式。**具体界面与按键步骤请以官方用户手册原文为准**。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | 最常用,适合快速体验与调试 |
| 板载 eMMC | 32/64/128/256GB,不可更换 |


支持的镜像:Ubuntu 20.04/22.04、Debian 11、Orange Pi OS(Droid/Arch/OH)、Android 12 等,以官网下载页为准。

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

## 板载 eMMC

Orange Pi 5B 的 eMMC 为板载焊接(32/64/128/256GB),不可更换。官方手册提供 RKDevTool 与 dd 等写入 eMMC 的方法,按手册操作。

## Android 12

可按官方手册使用对应 Android 镜像与官方工具烧录到 TF 卡或 eMMC。

## 参考资料

- 官方用户手册:官网 Orange Pi 5B 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 启动与登录:[快速上手](/docs/products/orangepi-5b/guide/quick-start)
