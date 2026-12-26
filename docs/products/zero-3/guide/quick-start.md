---
title: 快速上手
description: Orange Pi Zero 3 开箱配件、镜像烧录与首次启动步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi Zero 3 快速上手

本文按官方用户手册(v1.2)整理 Orange Pi Zero 3 的上手流程。完整参数见[硬件规格](/docs/products/zero-3/basics/overview)。

## 准备配件

| 配件 | 说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议使用品牌卡 |
| 电源 | Type-C **5V/2A**(5V/3A 亦可) |
| 显示器与线材 | **Micro HDMI** 转 HDMI 线 + HDMI 显示器 |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,板载千兆网口 |
| 13Pin 扩展板(可选) | 扩展 USB2.0 HOST×2、TV-OUT、音频、红外接收等 |
| USB 转 TTL(可选) | 3.3V 电平,波特率支持 115200 |
| 散热 | 高负载建议加装散热片 |

## 下载镜像

到官网对应型号的「服务与支持 / 资料下载」页下载镜像(入口见[资源下载](/docs/reference/downloads))。**镜像必须与型号匹配**,支持 Debian 11/12、Ubuntu 20.04/22.04、Android 12 TV 等。

## 烧录到 TF 卡(Linux)

1. 把 TF 卡插入读卡器并接到电脑。
2. 打开 balenaEtcher,选择已解压的 Linux 镜像。
3. 选择目标磁盘为 TF 卡,确认盘符无误。
4. 点击 Flash,等待写入与校验完成。
5. 安全弹出 TF 卡。

:::warning
**Android 镜像不能用 balenaEtcher**:Zero 3 的 Android 镜像只能在 Windows 下用 PhoenixCard(版本 4.2.8)烧录,详见[镜像烧录](/docs/products/zero-3/guide/flashing)。
:::

## 首次启动

1. 将烧好的 TF 卡插入 TF 卡槽。
2. 用 Micro HDMI 线连接显示器。
3. 如需扩展接口,把 13Pin 扩展板插入 13Pin 接口(**注意方向,不要插反**)。
4. 接上 USB 键鼠,插上网线。
5. 接入 Type-C 电源并打开电源开关。
6. 等待系统启动;需要看启动日志时连接[调试串口](/docs/products/zero-3/guide/serial-console)。

:::warning
**供电**:使用 Type-C 5V/2A(或 5V/3A)电源,不要接入高于 5V 的适配器,也不要仅依赖电脑 USB 口供电。外设较多时供电不足会导致不稳定。
:::

## 登录系统

官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

桌面版会自动登录到 `orangepi` 桌面;命令行版默认以 `orangepi` 自动登录终端,可用 `sudo auto_login_cli.sh -d` 关闭自动登录。首次登录后请立即修改默认密码。

## 指示灯状态

板上有红、绿两个 LED,均由软件控制:

- U-Boot 阶段:红灯亮、绿灯灭
- 进入内核/系统后:红灯灭、绿灯闪烁

:::note
**出厂 SPI Flash**:Zero 3 的 16MB SPI Flash 出厂自带微型 Linux,所以**未插 TF 卡时上电指示灯也会亮**;如果 SPI Flash 被清空,未插卡时灯就不亮。
:::

## 下一步

- [镜像烧录(含 Android / PhoenixCard)](/docs/products/zero-3/guide/flashing)
- [调试串口](/docs/products/zero-3/guide/serial-console)
- [GPIO 与排针](/docs/products/zero-3/guide/gpio)
- [网络配置](/docs/products/zero-3/guide/network)
