---
title: 镜像烧录
description: Orange Pi 3B 的 TF 卡、eMMC、SPI Flash + NVMe 与 Android 镜像烧录方法。
slug: flashing
sidebar_position: 4
---

# Orange Pi 3B 镜像烧录

本页按官方用户手册(v1.9)归纳 Orange Pi 3B 支持的烧录方式。**具体界面与按键步骤请以手册原文为准**。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | 最常用,适合快速体验与调试 |
| eMMC 模块 | 16/32/64/128/256GB(具体视模块) |
| SPI Flash + NVMe SSD | 引导固件写入 SPI Flash,系统写入 M.2 NVMe SSD(M.2 M-KEY 为选配) |
| SPI Flash + SATA SSD | M.2 M-KEY 可选支持 SATA3 SSD |

支持的镜像类型:Android 11、Ubuntu 20.04/22.04、Debian 11/12、OpenHarmony 4.0 Beta1、Orange Pi OS(Arch/OH) 等,以官网下载页提供为准。

## 烧录工具

- **Windows**:balenaEtcher、RKDevTool(需配合 USB 驱动)、Win32Diskimager、SDDiskTool(Android)
- **Ubuntu / Linux**:balenaEtcher、`dd` 命令

## 烧录 Linux 镜像到 TF 卡

1. 下载对应型号的镜像并解压得到 `.img` 文件。
2. 使用 balenaEtcher:选择镜像 → 选择 TF 卡 → Flash → 等待校验完成。
3. 或使用 RKDevTool(先安装驱动,按手册进入 Loader / MaskROM 模式);也可使用 Win32Diskimager。
4. 烧录完成后安全弹出 TF 卡。

:::warning
烧录会清空目标介质。使用 RKDevTool 或 dd 前,务必确认目标设备,避免误写电脑硬盘。
:::

## 烧录到 eMMC

官方手册提供两种方式:

- **RKDevTool**(Windows,USB 连接)
- **dd 命令**(开发板 Linux 内执行)

eMMC 设备节点与进入烧录模式的方法以手册为准。

## 烧录到 SPI Flash + NVMe SSD

官方手册提供三种方式:

- **RKDevTool**
- **dd 命令**
- **balenaEtcher**

烧录完成后可不插 TF 卡,直接从 NVMe 启动。

## Android 镜像

- **烧录到 TF 卡**:手册提供通过 USB2.0 烧录口烧录,以及使用 SDDiskTool 两种方法。
- **烧录到 eMMC**:可通过 USB2.0 烧录口,或先通过 TF 卡启动 Android 11 再写入 eMMC。
- **烧录到 SPI Flash + NVMe**:手册有对应章节,使用前请确认 M.2 模块类型与工具版本。

## Orange Pi OS(OH)

官方手册提供 Orange Pi OS(OH) 烧录到 TF 卡与 eMMC 的方法。

## 清空 SPI Flash

手册提供「使用 RKDevTool 清空 SPIFlash 的方法」。清空后如果没有可启动的 TF 卡或 eMMC,开发板将无法启动,操作前请准备好恢复镜像。

## 参考资料

- 官方用户手册:官网 Orange Pi 3B 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 启动与登录:[快速上手](/docs/products/orangepi-3b/guide/quick-start)
