---
title: 快速上手
description: Orange Pi RK3399 配件准备、镜像烧录、首次启动与登录步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi RK3399 快速上手

本页按 Orange Pi 官方 Wiki 资料整理 Orange Pi RK3399 的上手流程。板级细节(如调试串口波特率、烧录工具)请以官方资料为准。完整参数见[硬件规格](/docs/products/orangepi-rk3399/basics/hardware-specs)。

## 准备配件

| 配件 | 说明 |
| --- | --- |
| TF 卡 | 8GB 及以上,Class 10 及以上,建议使用品牌卡 |
| 电源 | DC 12V 2A 供电; TypeC 供电; Battery 供电 |
| 显示器与线缆 | 1 x HDMI 2.0 ( Type-A ), 支持 4K@60 帧输出1 x; DP 1.2 (DisplayPort) , 支持 4K@60 帧输出2 x; MIPI , 支持双通道 2560x1600@60 帧输出; 1 x eDP 1.3 ( 4 lanes with 10.8Gbps ); 1 x HDMI IN 功能 |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线(可选) | 该型号无板载以太网口时,可通过 Wi-Fi 联网 |
| USB 转 TTL(可选) | 3.3V 电平,用于查看启动日志；接线与波特率以官方手册为准 |

:::warning
**电源要求**:DC 12V 2A 供电; TypeC 供电; Battery 供电。不要使用电压不符的电源适配器,也不要仅依赖电脑 USB 口为开发板供电。
:::

## 下载镜像

到官网 Orange Pi RK3399 页面「服务与支持 / 资料下载」获取对应镜像与官方工具(入口见[资源下载](/docs/reference/downloads))。**镜像必须与型号匹配**。支持的镜像:Android 6.0、Android8.1、Debian、Ubuntu。

## 烧录到 TF 卡

1. 用读卡器将 TF 卡接到电脑。
2. 打开 balenaEtcher(Windows 也可使用 Win32DiskImager 等工具),选择解压后的镜像。
3. 选择目标磁盘为 TF 卡,确认盘符无误后开始烧录。
4. 等待校验完成,安全弹出 TF 卡。

:::warning
烧录会清空整张 TF 卡,请先备份卡内数据。Android 镜像请按官方资料使用对应烧录工具(如 PhoenixCard 等,视平台而定)。
:::

## 首次启动与登录

1. 将烧好的 TF 卡插入卡槽。
2. 连接显示器、USB 键鼠与网线(如有)。
3. 接入电源适配器并上电。
4. 等待系统启动。首次启动可能需要数分钟完成分区扩容。

官方 Linux 镜像默认账号一般为:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

:::warning
默认密码请以所用镜像的说明为准;首次登录后立即使用 `passwd` 修改默认密码。
:::

## 调试串口

板载调试串口引脚:1 x 调试串口，用于开发调试。使用 **3.3V** USB 转 TTL 模块,按 GND→GND、RX→TX、TX→RX 交叉连接;波特率与流控参数以官方 Wiki 或用户手册为准。

## 指示灯

2 x 电源状态LED （红色和绿色）; 1 x mSATA 电源状态LED（绿色）。

## 下一步

- [Orange Pi RK3399 硬件规格](/docs/products/orangepi-rk3399/basics/hardware-specs)
- [开箱与配件](/docs/getting-started/unboxing)
- [系统镜像烧录](/docs/getting-started/flash-image)
- [首次启动与登录](/docs/getting-started/first-boot)
- [网络配置](/docs/getting-started/network)
- [常见问题 FAQ](/docs/reference/faq)
