---
title: 快速上手
description: Orange Pi 5 Pro 开箱配件、镜像烧录与首次启动步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi 5 Pro 快速上手

本文按官方用户手册(v1.3)整理 Orange Pi 5 Pro 的上手流程。完整参数见[硬件规格](/docs/products/orangepi-5-pro/basics/hardware-specs)。

## 准备配件

| 配件 | 说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议品牌卡 |
| 电源 | Type-C **5V@5A**,不支持 PD 协商 |
| 显示器与线材 | HDMI 线 + HDMI 显示器;可用 HDMI 2.1 / HDMI 2.0 输出 |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,千兆网口(需 PoE+ 时另配 PoE+ HAT) |
| USB 转 TTL(可选) | 3.3V,用于调试串口(在 40Pin 中,波特率 1500000) |
| 散热风扇 | 5V 2Pin 1.25mm 接口 |

## 下载镜像

到官网 Orange Pi 5 Pro 页面「服务与支持 / 资料下载」获取镜像(入口见[资源下载](/docs/reference/downloads))。**镜像必须与型号匹配**,支持 Orange Pi OS、Ubuntu、Debian、Android 12 等。

## 烧录到 TF 卡

1. 用读卡器把 TF 卡接到电脑。
2. 打开 balenaEtcher(Windows 也可用 Win32Diskimager / RKDevTool),选择解压后的镜像。
3. 选择目标磁盘为 TF 卡,确认盘符后烧录。
4. 等待校验完成,安全弹出 TF 卡。

:::warning
烧录会清空整张 TF 卡。更完整的 eMMC / SPI Flash + NVMe / SATA SSD / Android 烧录方式见[镜像烧录](/docs/products/orangepi-5-pro/guide/flashing)。
:::

## 首次启动

1. 将烧好的 TF 卡插入 TF 卡槽(已烧录 SPI Flash + NVMe 时可不插 TF)。
2. 用 HDMI 线连接显示器。
3. 接上 USB 键鼠,插上网线。
4. 接入 Type-C 电源并上电。
5. 等待系统启动;需要日志时连接 40Pin 中的[调试串口](/docs/products/orangepi-5-pro/guide/serial-console)。

:::warning
**供电**:使用 Type-C 5V@5A 电源,不支持 PD 协商;不要用高于 5V 的适配器或电脑 USB 口供电。
:::

## 登录系统

官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

首次登录后请立即用 `passwd` 修改默认密码。详见[首次登录与初始设置](/docs/products/orangepi-5-pro/guide/login)。

## 指示灯状态

板载 RGB 三色 LED:上电后**红灯常亮**(硬件控制);内核启动后**绿灯、蓝灯闪烁**(软件控制)。可在 `/sys/class/leds/` 调整触发方式。

## 下一步

- [镜像烧录](/docs/products/orangepi-5-pro/guide/flashing)
- [调试串口](/docs/products/orangepi-5-pro/guide/serial-console)
- [GPIO 与排针](/docs/products/orangepi-5-pro/guide/gpio)
- [网络配置](/docs/products/orangepi-5-pro/guide/network)
- [常见问题 FAQ](/docs/products/orangepi-5-pro/guide/faq)
