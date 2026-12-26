---
title: 快速上手
description: Orange Pi 5 Plus 开箱配件、镜像烧录与首次启动步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi 5 Plus 快速上手

本文按官方用户手册(v1.5)整理 Orange Pi 5 Plus 的上手流程。完整参数见[硬件规格](/docs/products/orangepi-5-plus/basics/overview)。

## 准备配件

| 配件 | 说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;官方建议 32GB 或以上品牌卡 |
| 电源 | Type-C **5V@4A**(或 5V/5A),不支持 PD 协商 |
| 显示器与线材 | HDMI 线 + HDMI 显示器;也可用 Type-C 转 HDMI |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,首次联网推荐有线 |
| USB 转 TTL(可选) | 3.3V,官方建议 CH340,波特率需支持 1500000 |
| 散热 | 高负载建议加装 5V 风扇或散热片 |

## 下载镜像

到官网对应型号的「服务与支持 / 资料下载」页下载镜像(入口见[资源下载](/docs/reference/downloads))。**镜像必须与型号匹配**,支持 Ubuntu、Debian、Orange Pi OS、OpenWRT、Android 12 等。

## 烧录到 TF 卡

1. 把 TF 卡插入读卡器并接到电脑。
2. 打开 balenaEtcher,选择已解压的镜像文件。
3. 选择目标磁盘为 TF 卡,确认盘符无误。
4. 点击 Flash,等待写入与校验完成。
5. 安全弹出 TF 卡。

:::warning
烧录会清空整张 TF 卡。请确认选中的是 TF 卡而不是电脑硬盘。eMMC、NVMe、Android 等其他介质的烧录方法见[镜像烧录](/docs/products/orangepi-5-plus/guide/flashing)。
:::

## 首次启动

1. 将烧好的 TF 卡插入 TF 卡槽(若已烧录 eMMC 模块或 SPI Flash + NVMe SSD,按对应介质启动)。
2. 用 HDMI 线连接显示器。
3. 接上 USB 键鼠,插上网线。
4. 接入 Type-C 电源并打开电源开关。
5. 等待系统启动;需要看启动日志时连接[调试串口](/docs/products/orangepi-5-plus/guide/serial-console)。

:::warning
**别接错电源口**:Orange Pi 5 Plus 有两个外观相同的 Type-C 接口,只有**网口旁边竖着的那个**是电源口,另一个没有供电功能。电源只可用 5V,不要用高于 5V 的适配器或电脑 USB 口供电。
:::

## 登录系统

官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

桌面版会自动登录到 `orangepi` 桌面;命令行版默认以 `orangepi` 自动登录终端,可用 `sudo auto_login_cli.sh -d` 关闭自动登录。首次登录后请立即修改默认密码。

## 指示灯状态

板上有 RGB 三色指示灯:上电后**红灯常亮**(硬件控制,软件无法关闭);内核启动后**绿灯、蓝灯闪烁**。绿灯/蓝灯可在 `/sys/class/leds/` 下调整触发方式,也可运行 `sudo orangepi-config` 在 System → Hardware 中关闭。

## 下一步

- [镜像烧录(含 eMMC / NVMe / Android)](/docs/products/orangepi-5-plus/guide/flashing)
- [调试串口](/docs/products/orangepi-5-plus/guide/serial-console)
- [GPIO 与排针](/docs/products/orangepi-5-plus/guide/gpio)
- [网络配置](/docs/products/orangepi-5-plus/guide/network)
