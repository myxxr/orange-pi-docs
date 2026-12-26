---
title: 镜像烧录
description: Orange Pi Zero 2W 的 TF 卡 Linux 镜像、Android(PhoenixCard)与 SPI Flash 说明。
slug: flashing
sidebar_position: 4
---

# Orange Pi Zero 2W 镜像烧录

本页按官方用户手册(v1.3)归纳 Orange Pi Zero 2W 的烧录方式。**具体界面步骤请以手册原文为准**。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | Linux 与 Android 镜像的主要启动介质 |
| SPI Flash | 16MB,出厂自带微型 Linux;不是常规系统盘 |

支持的镜像:Debian 11/12、Ubuntu 20.04/22.04、Android 12 TV、Orange Pi OS(Arch)等,以官网下载页为准。Zero 2W 没有 eMMC 与 NVMe 接口。

## 工具

- **Windows(Linux 镜像)**:balenaEtcher、Win32Diskimager
- **Ubuntu / Linux(Linux 镜像)**:balenaEtcher(或按手册步骤使用命令行工具)
- **Windows(Android 镜像)**:PhoenixCard **4.2.8**(仅 Windows)

## 烧录 Linux 镜像到 TF 卡

1. 下载并解压对应 Linux 镜像,得到 `.img` 文件。
2. 用 balenaEtcher 选择镜像与 TF 卡,Flash 并等待校验完成;Windows 也可用 Win32Diskimager。
3. 烧录完成后安全弹出 TF 卡。

:::warning
烧录会清空整张 TF 卡。建议使用闪迪等品牌 Class 10 TF 卡,部分非闪迪卡存在启动卡住的问题。
:::

## 烧录 Android 镜像到 TF 卡(PhoenixCard)

- 只能在 **Windows** 下使用 **PhoenixCard 4.2.8** 烧录,不能用 balenaEtcher / Win32Diskimager。
- 使用前需安装 **Microsoft Visual C++ 2008 Redistributable - x86**,否则格式化/烧录会报错。
- PhoenixCard 的「恢复卡」与「烧卡」都会清空 TF 卡,操作前确认盘符。
- 烧录完成后 Windows 只能看到其中一个分区属于正常现象,直接插板启动即可。

## SPI Flash 说明

板载 16MB SPI Flash 出厂默认烧录了微型 Linux 系统:未插 TF 卡上电时,绿灯也会闪烁(内核启动后)。如果 SPI Flash 被清空,未插卡时只会看到红灯常亮。日常使用以 TF 卡系统为准,不要随意擦写 SPI Flash。

## 参考资料

- 官方用户手册:官网 Orange Pi Zero 2W 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 启动与登录:[快速上手](/docs/products/zero-2w/guide/quick-start)
