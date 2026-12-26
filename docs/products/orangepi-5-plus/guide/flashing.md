---
title: 镜像烧录
description: Orange Pi 5 Plus 的 TF 卡、eMMC、SPI Flash + NVMe 与 Android 镜像烧录方法。
slug: flashing
sidebar_position: 4
---

# Orange Pi 5 Plus 镜像烧录

本页按官方用户手册(v1.5)归纳 Orange Pi 5 Plus 支持的烧录方式。**具体界面与按键步骤请以手册原文为准**,不同镜像版本可能略有差异。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | 最常用,适合快速体验与调试 |
| eMMC 模块 | 通过板载 eMMC 插座连接,容量 16/32/64/128/256GB |
| SPI Flash + NVMe SSD | 引导固件写入 SPI Flash,系统写入 M.2 NVMe SSD |
| Android | 可烧录到 TF 卡、eMMC 或 SPI Flash + NVMe |
| Orange Pi OS | 可烧录到 TF 卡、eMMC 或 SPI Flash + NVMe |

支持的镜像类型:Ubuntu 20.04/22.04、Debian 11/12、Orange Pi OS(Droid/Arch/OH)、OpenWRT、Android 12 等,以官网下载页提供为准。

## 烧录工具

- **Windows**:balenaEtcher、RKDevTool(瑞芯微平台,需配合 USB 驱动 DriverAssitant)、Win32DiskImager
- **Ubuntu / Linux**:balenaEtcher、`dd` 命令

## 烧录 Linux 镜像到 TF 卡

1. 下载对应型号的镜像并解压得到 `.img` 文件。
2. 使用 balenaEtcher:选择镜像 → 选择 TF 卡 → Flash → 等待校验完成。
3. 或在 Windows 下使用 RKDevTool(需先安装驱动,按手册进入 Loader / MaskROM 模式)烧录;也可用 Win32DiskImager。
4. 烧录完成后安全弹出 TF 卡。

:::warning
烧录会清空目标介质。使用 RKDevTool 或 dd 前,务必确认目标设备,避免误写电脑硬盘。
:::

## 烧录到 eMMC

Orange Pi 5 Plus 板载 eMMC 插座,可外接 eMMC 模块。官方手册提供两种方式:

- **RKDevTool**:通过 USB 连接电脑,进入烧录模式后写入 eMMC。
- **dd 命令**:先在开发板 Linux 系统中确认 eMMC 设备节点,再用 `dd` 写入。

eMMC 设备节点与烧录模式进入方式请以手册「烧录 Linux 镜像到 eMMC 中的方法」为准。

## 烧录到 SPI Flash + NVMe SSD

可通过以下方式烧录(详见手册对应小节):

- **RKDevTool**:从 Windows 烧录引导固件与系统。
- **dd 命令**:在开发板 Linux 系统内写入。
- **balenaEtcher**:在特定步骤下写入 NVMe SSD。

M.2 插槽为 2280 M-KEY(PCIe 3.0 x4),支持 NVMe SSD。烧录前先确认 SSD 已插好,并注意部分操作会清空 SPI Flash。

## Android / OpenWRT / Orange Pi OS

- **Android 12**:可按手册选择烧录到 TF 卡、eMMC 或 SPI Flash + NVMe,使用官网提供的 Android 镜像与对应烧录工具。
- **OpenWRT**:官方手册提供 RKDevTool 与 dd 两种烧录到 SPI Flash 的方法。
- **Orange Pi OS(Droid)**:可烧录到 TF 卡、eMMC 或 SPI Flash + NVMe。

## 清空 SPI Flash

需要恢复或重写引导时,手册提供「使用 RKDevTool 清空 SPIFlash 的方法」。清空后如果没有可启动的 TF 卡/eMMC/NVMe,开发板将无法启动,请提前准备好可恢复的镜像。

## 参考资料

- 官方用户手册:官网 Orange Pi 5 Plus 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 启动与登录:[快速上手](/docs/products/orangepi-5-plus/guide/quick-start)
