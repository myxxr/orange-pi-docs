---
title: 镜像烧录
description: Orange Pi 3 Plus 的 TF 卡、eMMC、SPI Flash 与镜像烧录入口说明。
slug: flashing
sidebar_position: 4
---

# Orange Pi 3 Plus 镜像烧录

本页汇总 Orange Pi 3 Plus 的启动介质与烧录思路。**当前资料库未收录该型号的官方用户手册 PDF**,具体工具版本、按键与操作界面请以官网下载页手册与官方说明为准。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | 最常用的启动介质 |
| eMMC | 16/32/64/128GB(板载或模块) |
| SPI Flash | 128Mb(板载或模块);与 eMMC 二选一 |

支持的镜像:Android 9、Ubuntu、Debian 等,以官网下载页提供为准。

## Linux 镜像烧录到 TF 卡

1. 准备 8GB 及以上、Class 10 及以上的品牌 TF 卡。
2. 下载并解压对应镜像,得到 `.img` 文件。
3. 用 balenaEtcher 选择镜像与 TF 卡,点击 Flash 等待校验完成;Windows 下也可使用 Win32Diskimager。
4. 烧录完成后安全弹出 TF 卡。

:::warning
烧录会清空整张 TF 卡,操作前确认目标盘符。详细通用步骤与校验方法见[系统镜像烧录](/docs/getting-started/flash-image)。
:::

## Android 镜像

Orange Pi 3 Plus 支持 Android 9。Android 镜像与 Linux 镜像的烧录工具通常不同(平台专用工具),请以官网资料下载页中的用户手册与官方工具说明为准,不要混用 Linux 镜像烧录工具。

## 烧录到 eMMC

Orange Pi 3 Plus 的 eMMC 为板载或模块(16/32/64/128GB),与 SPI Flash 二选一。烧录到 eMMC 的方法(USB 烧录工具或从 TF 卡系统写入)请以官方用户手册为准。

## SPI Flash

SPI Flash 为 128Mb,用于引导固件。不要随意擦写;若需恢复,请按官方手册操作并提前准备可启动的 TF 卡镜像。

## 参考资料

- 官方用户手册与工具:官网 Orange Pi 3 Plus 页面「服务与支持 / 资料下载」
- 通用烧录流程:[镜像烧录](/docs/getting-started/flash-image)
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
