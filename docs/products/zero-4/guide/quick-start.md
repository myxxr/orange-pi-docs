---
title: 快速上手
description: Orange Pi Zero 4 配件准备、镜像烧录、首次启动与登录步骤。
slug: quick-start
sidebar_position: 1
---

# Orange Pi Zero 4 快速上手

本页按香橙派官网 Zero 4 参数页与产品页整理上手流程;未公开的板级细节(如调试串口波特率、按键定义)请以官方手册为准。完整参数见[硬件规格](/docs/products/zero-4/basics/hardware-specs)。

## 准备配件

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 8GB 及以上、Class 10 及以上(建议品牌卡);TF 卡槽最高支持 128GB |
| 电源适配器 | Type-C **5V/3A**,接入标注「Type-C 5V/3A」的电源口 |
| 显示器与线材 | Mini HDMI 线 + 显示器,或 Type-C(USB 3.1 & eDP/DP)转接线 |
| USB 键鼠 | 标准 USB 键鼠(按板载接口/13Pin 扩展连接) |
| 网线 | RJ45 千兆网口 |
| 散热风扇(可选) | 2Pin 风扇接口 |
| USB 转 TTL(可选) | 3.3V 电平,用于查看启动日志;接线与波特率以官方手册为准 |
| 天线 | 板载 Wi-Fi 6 + 蓝牙 5.4 模块,按需连接配套外接天线 |

:::warning
**只使用 5V 电源**:Type-C 电源口为 5V/3A,不要接入高于 5V 的适配器,也不要仅依赖电脑 USB 口供电。板上有两个 Type-C 接口,请勿把电源接到 **Type-C & DP1.4** 接口。
:::

## 下载镜像

到官网 [Orange Pi Zero 4 产品页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-Zero-4.html)「服务与支持 / 资料下载」获取对应镜像与官方工具。**镜像必须与 Zero 4 匹配**,支持的系统以官网下载页为准。

## 烧录镜像

- **TF 卡**:用读卡器将 TF 卡接到电脑,使用 balenaEtcher 等工具写入镜像。
- **板载 eMMC / UFS**(如所购版本带存储):烧录工具与步骤以官方手册为准。

详见[镜像烧录](/docs/products/zero-4/guide/flashing)。

:::warning
烧录会清空目标介质。写入前请确认目标盘符/设备节点,避免误写电脑硬盘。
:::

## 首次启动

1. 将烧好镜像的 TF 卡插入 TF 卡槽。
2. 用 Mini HDMI 线连接显示器(或使用 Type-C 显示输出)。
3. 连接 USB 键鼠与网线。
4. 接入 Type-C 5V/3A 电源并上电。
5. 等待系统启动,首次启动可能需要数分钟完成分区扩容。

## 默认账号

官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

默认账号以所用镜像说明为准;首次登录后请立即使用 `passwd` 修改密码。

## 调试串口

Zero 4 的调试串口位置与波特率以官方手册为准;使用 **3.3V** USB 转 TTL 模块,按 GND→GND、RX→TX、TX→RX 交叉连接。详见[调试串口](/docs/products/zero-4/guide/serial-console)。

## 下一步

- [镜像烧录](/docs/products/zero-4/guide/flashing)
- [调试串口](/docs/products/zero-4/guide/serial-console)
- [网络配置](/docs/products/zero-4/guide/network)
- [GPIO 与扩展接口](/docs/products/zero-4/guide/gpio)
- [供电方式](/docs/products/zero-4/guide/power)
- [Orange Pi Zero 4 硬件规格](/docs/products/zero-4/basics/hardware-specs)
