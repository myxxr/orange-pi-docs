---
title: 快速上手
description: Orange Pi Zero 2W 开箱配件、镜像烧录与首次启动步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi Zero 2W 快速上手

本文按官方用户手册(v1.3)整理 Orange Pi Zero 2W 的上手流程。完整参数见[硬件规格](/docs/products/zero-2w/basics/hardware-specs)。

## 准备配件

| 配件 | 说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;官方资料特别建议使用闪迪品牌 TF 卡 |
| 电源 | Type-C **5V/2A**(5V/3A 亦可) |
| 显示器与线材 | **Mini HDMI** 转 HDMI 线 + HDMI 显示器 |
| USB 键鼠 | 使用 Type-C 转 USB 转接头连接 |
| 网线(可选) | 需配合 24Pin 扩展板使用 100M 以太网 |
| 24Pin 扩展板(可选) | 扩展 USB×2、100M 网口、红外、音频、TV-OUT、按键 |
| USB 转 TTL(可选) | 3.3V,用于调试串口(波特率 115200) |

## 下载镜像

到官网 Orange Pi Zero 2W 页面「服务与支持 / 资料下载」获取镜像(入口见[资源下载](/docs/reference/downloads))。**镜像必须与型号匹配**,支持 Debian、Ubuntu、Android 12 TV、Orange Pi OS(Arch)等。

## 烧录到 TF 卡(Linux)

1. 用读卡器把 TF 卡接到电脑。
2. 打开 balenaEtcher,选择解压后的 Linux 镜像。
3. 选择目标磁盘为 TF 卡,确认盘符后烧录。
4. 等待校验完成,安全弹出 TF 卡。

:::warning
**Android 镜像不能用 balenaEtcher**:Zero 2W 的 Android 镜像需在 Windows 下用 PhoenixCard 4.2.8 烧录,详见[镜像烧录](/docs/products/zero-2w/guide/flashing)。
:::

## 首次启动

1. 将烧好的 TF 卡插入 TF 卡槽。
2. 用 Mini HDMI 线连接显示器。
3. 如需扩展接口,通过排线接入 24Pin 扩展板。
4. 接上 USB 键鼠(或通过 USB HUB)。
5. 接入 Type-C 电源并上电。
6. 需要日志时连接[调试串口](/docs/products/zero-2w/guide/serial-console)。

:::warning
**供电**:Type-C 5V/2A(5V/3A 亦可);板上两个 Type-C 均可供电,不要使用高于 5V 的电源。
:::

## 登录系统

官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

首次登录后请立即用 `passwd` 修改默认密码。详见[首次登录与初始设置](/docs/products/zero-2w/guide/login)。

## 指示灯状态

- **红灯**:上电后常亮(硬件控制)。
- **绿灯**:软件控制;U-Boot 阶段灭,进入内核后闪烁。出厂 SPI Flash 自带微型 Linux,未插 TF 卡时绿灯也会闪。

## 下一步

- [镜像烧录](/docs/products/zero-2w/guide/flashing)
- [调试串口](/docs/products/zero-2w/guide/serial-console)
- [GPIO 与排针](/docs/products/zero-2w/guide/gpio)
- [网络配置](/docs/products/zero-2w/guide/network)
- [常见问题 FAQ](/docs/products/zero-2w/guide/faq)
