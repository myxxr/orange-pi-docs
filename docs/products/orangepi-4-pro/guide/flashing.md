---
title: 镜像烧录
description: Orange Pi 4 Pro 的 TF 卡 / eMMC / NVMe 等启动介质与 Linux、Android 镜像烧录方式总览。
slug: flashing
sidebar_position: 10
---

# Orange Pi 4 Pro 镜像烧录

本页是各烧录方式的总览,按介质与系统列出该看哪篇文档。具体界面步骤请进入对应页面或官方用户手册。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡(uSD) | 最高支持 128GB;最常用的启动与调试介质 |
| eMMC 模块 | 可选 16/32/64/128GB,需安装到板载 eMMC 扩展接口 |
| M.2 M-KEY NVMe SSD | PCIe 3.0,用于大容量存储(方法与启动配置以官方手册为准) |
| SPI Flash | 板载 128Mb(默认)或 256Mb 可选,存放引导固件,不要随意擦写 |

支持的镜像:Ubuntu、Debian、Android 13 等,以官网下载页提供为准。官方 Linux 镜像文件名中的型号为 `Orangepi4pro`。

## 烧录工具

| 系统 / 镜像 | 工具 |
| --- | --- |
| Linux 镜像(Windows) | balenaEtcher、Win32Diskimager |
| Linux 镜像(Ubuntu) | balenaEtcher(或按手册步骤使用命令行工具) |
| Android 镜像 | PhoenixCard **4.2.8**(仅 Windows,需 Visual C++ 2008 x86 运行库) |

:::warning
**工具不能混用**:Linux 镜像使用 balenaEtcher / Win32Diskimager;Android 镜像只能使用 PhoenixCard 4.2.8 在 Windows 下烧录,不要用 balenaEtcher 或 Win32Diskimager 烧 Android。任何烧录都会清空目标介质,操作前确认盘符。
:::

## Linux 镜像 → TF 卡

- Windows 详细步骤:[Windows 下烧录 Linux 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-linux-windows)
- Ubuntu 详细步骤:[Ubuntu 下烧录 Linux 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-linux-ubuntu)
- TF 卡要求:8GB 及以上、Class 10 及以上,建议品牌卡。
- 官方镜像压缩包通常附带 `.sha` 校验文件,解压后建议先校验再烧录。

## Android 镜像 → TF 卡

使用 PhoenixCard 4.2.8 在 Windows 上烧录,「制作卡的种类」选择**启动卡**,详见[烧写 Android 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-android-tf)。

## Android 镜像 → eMMC

先安装 eMMC 模块,再用 PhoenixCard 以**量产卡**方式写入 TF 卡,插卡上电后由开发板自动把固件写入 eMMC,详见[烧写 Android 镜像到 eMMC](/docs/products/orangepi-4-pro/guide/flash-android-emmc)。

:::danger
eMMC 烧录过程中不要断电、不要拔 TF 卡,否则 eMMC 中的固件会不完整,可能导致无法再启动。
:::

## Linux 镜像 → eMMC / NVMe

Orange Pi 4 Pro 支持 eMMC 模块与 M.2 NVMe SSD,但对应的 Linux 烧录步骤不在本页展开,以免与官方手册的版本差异产生误导。请以官网资料下载页中的 **Orange Pi 4 Pro 用户手册(v1.4)** 对应章节为准;已写入 eMMC / NVMe 的镜像可从对应介质启动。

## 烧录后

烧录完成并确认校验通过后,前往[启动开发板](/docs/products/orangepi-4-pro/guide/boot)或直接看[快速上手](/docs/products/orangepi-4-pro/guide/quick-start)。
