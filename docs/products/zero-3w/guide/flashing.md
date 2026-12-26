---
title: 镜像烧录
description: Orange Pi Zero 3W 的 TF 卡、eMMC 与 UFS 镜像烧录说明。
slug: flashing
sidebar_position: 2
---

# Orange Pi Zero 3W 镜像烧录

Zero 3W 支持从 TF 卡启动,所购版本带板载 eMMC / UFS 时也可写入板载存储。**具体烧录工具与按键步骤以官方用户手册为准。**

## 支持的介质

| 介质 | 说明 |
| --- | --- |
| TF 卡 | TF 卡槽,最高支持 128GB;最常用的启动介质 |
| 板载 eMMC | 8GB / 16GB / 32GB 可选(默认空贴) |
| 板载 UFS | 32GB / 64GB / 128GB 可选(默认空贴) |

支持的镜像:Android、Debian、Ubuntu、OpenHarmony 等,以官网下载页为准。

## 烧录 Linux 镜像到 TF 卡

1. 下载并解压镜像,得到 `.img` 文件。
2. 用读卡器把 TF 卡接到电脑。
3. 打开 balenaEtcher,选择镜像与 TF 卡,Flash 并等待校验完成。
4. 烧录完成后安全弹出 TF 卡,插入 Zero 3W 的 TF 卡槽启动。

## 烧录到板载 eMMC / UFS

板载 eMMC / UFS 的烧录方式(全志平台常用 PhoenixCard 等官方工具或按手册通过 USB 烧录)与进入烧录模式的按键操作,请参考官网 Zero 3W 页面提供的用户手册与工具。**不要在未确认设备节点的情况下执行 `dd` 或格式化操作。**

## 烧录 Android 镜像

Android 镜像请按官方资料使用对应烧录工具写入 TF 卡或板载存储,具体步骤以官方手册为准。

:::danger
**确认目标设备**:烧录会清空目标介质。使用写盘工具或 `dd` 前务必按容量确认目标设备,切勿写入电脑硬盘;上电前确认电源为 5V/3A 且接入正确的 Type-C 电源口。
:::

## 参考资料

- 官网下载页:[Orange Pi Zero 3W 产品页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-Zero-3W.html)「服务与支持 / 资料下载」
- [资源下载](/docs/reference/downloads)
- [快速上手](/docs/products/zero-3w/guide/quick-start)
