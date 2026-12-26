---
title: 镜像烧录
description: Orange Pi 3 LTS 的 TF 卡 / eMMC / SSD 与 Android 镜像烧录方式。
slug: flashing
sidebar_position: 4
---

# Orange Pi 3 LTS 镜像烧录

本页归纳 Orange Pi 3 LTS 支持的烧录方式。**具体界面与按键步骤请以官方用户手册原文为准**。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | 最常用,Linux/Android 镜像均可写入 TF 卡启动 |
| 板载 eMMC | 8GB,内容以实际批次为准 |


支持的镜像:Android 9.0、Ubuntu、Debian 等,以官网下载页为准。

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

## 板载 eMMC 与 Android

Orange Pi 3 LTS 板载 8GB eMMC。Linux 镜像写入 TF 卡即可启动;Android 镜像通常使用 PhoenixCard 等官方工具烧录到 TF 卡,具体以官方手册为准。

## 镜像选择

请使用官网下载页提供的对应镜像,不要使用其他型号的镜像。

## 参考资料

- 官方用户手册:官网 Orange Pi 3 LTS 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 启动与登录:[快速上手](/docs/products/orangepi-3-lts/guide/quick-start)
