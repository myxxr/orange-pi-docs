---
title: 快速上手
description: Orange Pi 3B 开箱配件、镜像烧录与首次启动步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi 3B 快速上手

本文按官方用户手册(v1.9)整理 Orange Pi 3B 的上手流程。完整参数见[硬件规格](/docs/products/orangepi-3b/basics/overview)。

## 准备配件

| 配件 | 说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议品牌卡 |
| 电源 | Type-C **5V/3A**,不支持 PD 协商 |
| 显示器与线材 | HDMI 线 + HDMI 显示器;也可用 MIPI DSI / eDP 屏幕 |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,板载千兆网口 |
| USB 转 TTL(可选) | 3.3V,官方建议 CH340,波特率需支持 1500000 |
| 散热 | 高负载建议加装 5V 风扇或散热片 |
| 数据线(可选) | USB2.0 公对公线,用于烧录 eMMC / NVMe 等 |

## 下载镜像

到官网对应型号的「服务与支持 / 资料下载」页下载镜像(入口见[资源下载](/docs/reference/downloads))。**镜像必须与型号匹配**,支持 Android 11、Ubuntu、Debian、OpenHarmony、Orange Pi OS 等。

## 烧录到 TF 卡

1. 把 TF 卡插入读卡器并接到电脑。
2. 打开 balenaEtcher,选择已解压的镜像文件。
3. 选择目标磁盘为 TF 卡,确认盘符无误。
4. 点击 Flash,等待写入与校验完成。
5. 安全弹出 TF 卡。

:::warning
烧录会清空整张 TF 卡。请确认选中的是 TF 卡而不是电脑硬盘。eMMC、NVMe 与 Android 的烧录方法见[镜像烧录](/docs/products/orangepi-3b/guide/flashing)。
:::

## 首次启动

1. 将烧好的 TF 卡插入 TF 卡槽(若已烧录 eMMC 或 SPI Flash + NVMe,按对应介质启动)。
2. 用 HDMI 线连接显示器。
3. 接上 USB 键鼠,插上网线。
4. 接入 Type-C 电源并打开电源开关。
5. 等待系统启动;需要看启动日志时连接[调试串口](/docs/products/orangepi-3b/guide/serial-console)。

:::warning
**供电**:使用 Type-C 5V/3A 电源,不要接入高于 5V 的适配器,也不要用电脑 USB 口给开发板供电。供电不足会导致启动失败或反复重启。
:::

## 登录系统

官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

桌面版会自动登录到 `orangepi` 桌面;命令行版默认以 `orangepi` 自动登录终端,可用 `sudo auto_login_cli.sh -d` 关闭自动登录。首次登录后请立即修改默认密码。

## 指示灯状态

板上有三个指示灯:

- **红灯**:上电后常亮(硬件控制,软件无法关闭)
- **绿灯**:内核启动后闪烁(软件控制)
- **PCIe 指示灯**:PCIe 有数据传输时闪烁

## 下一步

- [镜像烧录(含 eMMC / NVMe / Android)](/docs/products/orangepi-3b/guide/flashing)
- [调试串口](/docs/products/orangepi-3b/guide/serial-console)
- [GPIO 与排针](/docs/products/orangepi-3b/guide/gpio)
- [网络配置](/docs/products/orangepi-3b/guide/network)
