---
title: 镜像烧录
description: Orange Pi Zero 3 的 TF 卡 Linux 镜像、Android(PhoenixCard)与 SPI Flash 说明。
slug: flashing
sidebar_position: 4
---

# Orange Pi Zero 3 镜像烧录

本页按官方用户手册(v1.2)归纳 Orange Pi Zero 3 的烧录方式。**具体界面与按键步骤请以手册原文为准**。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | Linux 与 Android 镜像的主要启动介质 |
| SPI Flash | 16MB,出厂自带微型 Linux;不是常规系统盘 |
| 13Pin 扩展板 | 扩展 USB、TV-OUT、音频、红外,不用于系统启动 |

支持的镜像类型:Debian 11/12、Ubuntu 20.04/22.04、Android 12 TV 等,以官网下载页提供为准。Zero 3 **没有** eMMC 模块与 NVMe 接口。

## 工具

- **Windows(Linux 镜像)**:balenaEtcher、Win32Diskimager
- **Ubuntu / Linux(Linux 镜像)**:balenaEtcher(或按手册步骤使用命令行工具)
- **Windows(Android 镜像)**:PhoenixCard **4.2.8**(仅 Windows)

## 烧录 Linux 镜像到 TF 卡

1. 下载对应型号的 Linux 镜像并解压得到 `.img` 文件。
2. Windows 下使用 balenaEtcher:选择镜像 → 选择 TF 卡 → Flash → 等待校验完成;也可使用 Win32Diskimager。Ubuntu 下按手册步骤用 balenaEtcher 写入。
3. 烧录完成后安全弹出 TF 卡。

:::warning
烧录会清空整张 TF 卡。请确认选中的是 TF 卡而不是电脑硬盘。
:::

## 烧录 Android 镜像到 TF 卡(PhoenixCard)

- **只能使用 Windows 平台**的 PhoenixCard 软件,版本必须为 **PhonixCard-4.2.8**。
- 不要用烧录 Linux 镜像的软件(如 Win32Diskimager、balenaEtcher)去烧 Android 镜像。
- PhoenixCard 仅在 Windows 上提供,Linux / macOS 下无法烧录 Android 镜像。
- 使用前 Windows 需安装 **Microsoft Visual C++ 2008 Redistributable - x86**;若未安装,PhoenixCard 格式化 TF 卡或烧录 Android 时报错。安装包可从 Zero 3 官方资料页的官方工具中获取,或到微软官网下载。
- 需要 8GB 或更大容量、Class 10 及以上的 TF 卡,建议闪迪等品牌卡。

## SPI Flash 说明

Zero 3 板载 16MB SPI Flash,出厂默认烧录了一个微型 Linux 系统:未插 TF 卡上电时,指示灯仍会亮(U-Boot 阶段红灯亮,进入内核后绿灯闪烁)。如果 SPI Flash 被清空,不插 TF 卡上电时两个指示灯都不会亮。日常使用请以 TF 卡上的镜像为准。

## 参考资料

- 官方用户手册:官网 Orange Pi Zero 3 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 启动与登录:[快速上手](/docs/products/zero-3/guide/quick-start)
