---
title: 镜像烧录
description: Orange Pi 5 的 TF 卡、SPI Flash + NVMe / SATA、Android 与 OpenWRT 镜像烧录方法。
slug: flashing
sidebar_position: 4
---

# Orange Pi 5 镜像烧录

本页按官方用户手册(v2.2)归纳 Orange Pi 5 支持的烧录方式。**具体界面与按键步骤请以手册原文为准**。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | 最常用,适合快速体验与调试 |
| SPI Flash + NVMe SSD | 引导固件写入 SPI Flash,系统写入 M.2 NVMe SSD |
| SPI Flash + SATA SSD | 引导固件写入 SPI Flash,系统写入 SATA SSD |
| SPI Flash + USB 存储 | 引导固件写入 SPI Flash,系统写入 USB 存储设备 |

支持的镜像类型:Ubuntu、Debian、Orange Pi OS(Droid/OH 等)、Android 12、OpenWRT 等,以官网下载页提供为准。Orange Pi 5 无 eMMC 模块接口。

## 烧录工具

- **Windows**:balenaEtcher、RKDevTool(瑞芯微平台,需配合 USB 驱动)、Win32DiskImager
- **Ubuntu / Linux**:balenaEtcher、`dd` 命令

## 烧录 Linux 镜像到 TF 卡

1. 下载对应型号的镜像并解压得到 `.img` 文件。
2. 使用 balenaEtcher:选择镜像 → 选择 TF 卡 → Flash → 等待校验完成。
3. 或在 Windows 下使用 RKDevTool(先安装驱动,按手册进入 Loader / MaskROM 模式);也可使用 Win32Diskimager。
4. 烧录完成后安全弹出 TF 卡。

:::warning
烧录会清空目标介质。使用 RKDevTool 或 dd 前,务必确认目标设备,避免误写电脑硬盘。
:::

## 烧录到 SPI Flash + NVMe SSD

官方手册提供三种方式:

- **RKDevTool**(Windows)
- **dd 命令**(开发板 Linux 内执行)
- **balenaEtcher**

烧录完成后可不再插 TF 卡,直接从 NVMe 启动。

## 烧录到 SPI Flash + SATA SSD

官方手册提供:

- **dd 命令**
- **balenaEtcher**

## 烧录到 SPI Flash + USB 存储

手册同样给出对应方式,适合使用 USB 移动硬盘/SSD 的场景,具体步骤见手册对应小节。

## Android / OpenWRT / Orange Pi OS

- **Android 12**:可按手册烧录到 TF 卡,或 SPI Flash + NVMe / SATA SSD。
- **OpenWRT**:官方手册提供 RKDevTool 与 dd 烧录到 SPI Flash 的方法。
- **Orange Pi OS(Droid / OH)**:可烧录到 TF 卡,或 SPI Flash + NVMe / SATA SSD。

## 清空 SPI Flash

手册提供「使用 RKDevTool 清空 SPIFlash 的方法」。清空后如果没有可启动的 TF 卡或 SSD,开发板将无法启动,操作前请准备好恢复镜像。

## 参考资料

- 官方用户手册:官网 Orange Pi 5 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 启动与登录:[快速上手](/docs/products/orangepi-5/guide/quick-start)
