---
title: 镜像烧录
description: Orange Pi CM5 的 TF 卡 / eMMC 与 Android 镜像烧录方式。
slug: flashing
sidebar_position: 2
---

# Orange Pi CM5 镜像烧录

CM5 支持将系统镜像烧录到 TF 卡或核心板板载 eMMC。**具体界面与按键步骤请以《Orange Pi CM5 Base 底板 + 核心板 用户手册 v1.3》原文为准。**

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡 | MicroSD 卡槽,最小 16GB(推荐 32GB 及以上)、Class 10 及以上 |
| 板载 eMMC | 核心板板载 32GB / 64GB / 128GB / 256GB,出厂预装镜像 |
| Android | 通过 RKDevTool 烧录到 TF 卡或 eMMC |

支持的系统:Orange Pi OS、Android 12.1 / 13、OpenWRT、Debian 11 / 12、Ubuntu 20.04 / 22.04 等,以官网下载页为准。

## 烧录工具

- **Windows**:balenaEtcher(TF 卡)、RKDevTool(TF 卡 / eMMC / Android,需安装驱动)
- **Ubuntu / Linux**:balenaEtcher、`dd` 命令

## 烧录 Linux 镜像到 TF 卡

1. 下载并解压镜像,得到 `.img` 文件。
2. 用 balenaEtcher 选择镜像与 TF 卡,Flash 并等待校验完成。
3. 也可按手册使用 RKDevTool 烧录到 TF 卡(需要 USB 公对公数据线连接电脑与开发板)。
4. 烧录完成后安全弹出 TF 卡,插入底板 TF 卡槽启动。

## 烧录 Linux 镜像到 eMMC

- **RKDevTool(Windows)**:用 USB 公对公数据线连接电脑与开发板;按住 **MaskROM** 键再上电进入烧录模式,在 RKDevTool 中选择镜像并烧录到 eMMC。
- **dd 命令(Ubuntu)**:确认 eMMC 设备节点后使用 `dd` 写入,操作前务必核对设备名。

## 烧录 Android 镜像

按手册使用 RKDevTool 将 Android 镜像烧录到 TF 卡或 eMMC,步骤与 Linux 类似(进入 MaskROM 模式后由 RKDevTool 识别设备)。

:::danger
**确认目标设备**:烧录与 `dd` 写入都会清空目标介质。请按容量与设备名确认是 TF 卡还是 eMMC,切勿写入电脑硬盘。给开发板上电前请确认电源为 5V Type-C(5V@4A 或 5V@5A)。
:::

## 参考资料

- 官方用户手册:《Orange Pi CM5 Base 底板 + 核心板 用户手册 v1.3》— 官网 CM5 页面「服务与支持 / 资料下载」
- 镜像与工具入口:[资源下载](/docs/reference/downloads)
- 首次启动与登录:[快速上手](/docs/products/orangepi-cm5/guide/quick-start)
