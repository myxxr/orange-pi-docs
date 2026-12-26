---
title: 镜像烧录
description: Orange Pi 5 Ultra 的 TF 卡 / eMMC / SSD 与 Android 镜像烧录方式。
slug: flashing
sidebar_position: 4
---

# Orange Pi 5 Ultra 镜像烧录

本页归纳 Orange Pi 5 Ultra 支持的烧录方式。**具体界面与按键步骤请以官方用户手册原文为准**。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | 最常用,适合快速体验与调试 |
| eMMC | eMMC 插座或板载 eMMC(二选一,32–256GB) |
| SPI Flash + NVMe SSD | QSPI NOR 16MB + M.2 M-KEY NVMe SSD(PCIe 3.0 4-Lane) |


支持的镜像:Ubuntu、Debian、Orange Pi OS(Droid/Arch/OH)、Android 13 等,以官网下载页为准。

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

## eMMC

官方手册提供 RKDevTool 与 dd 等方式写入 eMMC;eMMC 插座与板载 eMMC 为二选一配置,按手册操作。

## SPI Flash + NVMe SSD

M.2 M-KEY 支持 NVMe SSD(PCIe 3.0 4-Lane);官方手册提供 RKDevTool、dd、balenaEtcher 等烧录方法,烧录后可不再插 TF 卡从 SSD 启动。

## Android 13

按官方手册使用对应 Android 镜像与官方工具烧录。

## 参考资料

- 官方用户手册:官网 Orange Pi 5 Ultra 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 启动与登录:[快速上手](/docs/products/orangepi-5-ultra/guide/quick-start)
