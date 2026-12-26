---
title: 快速上手
description: Orange Pi 3 LTS 开箱配件、镜像烧录与首次启动步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi 3 LTS 快速上手

本文按官方用户手册整理 Orange Pi 3 LTS 的上手流程。完整参数见[硬件规格](/docs/products/orangepi-3-lts/basics/hardware-specs)。

## 准备配件

| 配件 | 说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议使用闪迪 TF 卡 |
| 电源 | Type-C **5V/2A**(5V/3A 亦可) |
| 显示器与线材 | HDMI 线 + HDMI 显示器;也可用 AV 线输出 CVBS |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,千兆网口 |
| USB 转 TTL(可选) | 3.3V,调试串口,波特率 115200 |
| 红外遥控(可选) | 香橙派配套红外遥控器 |

## 下载镜像

到官网 Orange Pi 3 LTS 页面「服务与支持 / 资料下载」获取镜像(入口见[资源下载](/docs/reference/downloads))。**镜像必须与型号匹配**,支持 Android 9.0、Ubuntu、Debian 等。

## 烧录到 TF 卡

1. 用读卡器把 TF 卡接到电脑。
2. 打开 balenaEtcher(Windows 也可用 Win32Diskimager / RKDevTool 等,按型号),选择解压后的镜像。
3. 选择目标磁盘为 TF 卡,确认盘符后烧录。
4. 等待校验完成,安全弹出 TF 卡。

:::warning
烧录会清空整张 TF 卡。Android 与板载 eMMC 相关说明见[镜像烧录](/docs/products/orangepi-3-lts/guide/flashing)。
:::

## 首次启动

1. 将烧好的 TF 卡插入 TF 卡槽(已烧录板载 eMMC 或 SSD 时按对应介质启动)。
2. 用 HDMI/Micro HDMI 线连接显示器(按型号接口使用对应线缆)。
3. 接上 USB 键鼠,插上网线。
4. 接入 Type-C 电源并上电。
5. 等待系统启动;需要日志时连接[调试串口](/docs/products/orangepi-3-lts/guide/serial-console)。

:::warning
使用 Type-C 5V/2A(5V/3A 亦可)电源,不要使用高于 5V 的适配器。
:::

## 登录系统

官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

首次登录后请立即用 `passwd` 修改默认密码。详见[首次登录与初始设置](/docs/products/orangepi-3-lts/guide/login)。

## 指示灯状态

板载黄灯与红灯由软件控制:U-Boot 启动阶段**黄灯灭、红灯亮**;内核启动进入系统后**黄灯亮、红灯灭**。

## 下一步

- [镜像烧录](/docs/products/orangepi-3-lts/guide/flashing)
- [调试串口](/docs/products/orangepi-3-lts/guide/serial-console)
- [GPIO 与排针](/docs/products/orangepi-3-lts/guide/gpio)
- [网络配置](/docs/products/orangepi-3-lts/guide/network)
- [常见问题 FAQ](/docs/products/orangepi-3-lts/guide/faq)
