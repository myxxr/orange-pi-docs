---
title: 快速上手
description: Orange Pi 3 Plus 开箱配件、镜像烧录与首次启动步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi 3 Plus 快速上手

本文为 Orange Pi 3 Plus(AMLogic S905D3)的上手流程。完整参数见[硬件规格](/docs/products/orangepi-3-plus/basics/hardware-specs)。

## 准备配件

| 配件 | 说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议品牌卡 |
| 电源 | Type-C **5V/3A** |
| 显示器与线材 | HDMI 线 + HDMI 显示器;也可使用 MIPI DSI 屏幕 |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,板载千兆网口 |
| USB 转 TTL(可选) | 3.3V 电平,用于查看启动 Log |

## 下载镜像

到官网 Orange Pi 3 Plus 的「服务与支持 / 资料下载」页获取镜像、用户手册与工具(入口见[资源下载](/docs/reference/downloads))。**镜像必须与型号匹配**,支持 Android 9、Ubuntu、Debian 等。

## 烧录到 TF 卡

1. 用读卡器把 TF 卡接到电脑。
2. 使用 balenaEtcher(Windows 也可用 Win32Diskimager)选择解压后的 Linux 镜像。
3. 选择目标磁盘为 TF 卡,确认盘符后开始烧录。
4. 等待写入与校验完成,安全弹出 TF 卡。

:::warning
烧录会清空整张 TF 卡。请确认选中的是 TF 卡而不是电脑硬盘;Android 镜像请使用对应官方工具按手册烧录,更多说明见[镜像烧录](/docs/products/orangepi-3-plus/guide/flashing)。
:::

## 首次启动

1. 将烧好的 TF 卡插入 TF 卡槽(已写入 eMMC 时可不插 TF 卡)。
2. 用 HDMI 线连接显示器。
3. 接上 USB 键鼠,插上网线。
4. 接入 Type-C 电源并上电。
5. 等待系统启动;无画面时可连接[调试串口](/docs/products/orangepi-3-plus/guide/serial-console)查看日志。

:::warning
**供电**:使用 Type-C 5V/3A 电源,不要接入高于 5V 的适配器,也不要仅依靠电脑 USB 口供电。
:::

## 登录系统

Orange Pi 官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

首次登录后请立即用 `passwd` 修改默认密码。若所用镜像有单独的账号说明,以镜像说明为准。

## 下一步

- [镜像烧录](/docs/products/orangepi-3-plus/guide/flashing)
- [调试串口](/docs/products/orangepi-3-plus/guide/serial-console)
- [GPIO 与排针](/docs/products/orangepi-3-plus/guide/gpio)
- [网络配置](/docs/products/orangepi-3-plus/guide/network)
