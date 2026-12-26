---
title: 准备需要的配件
description: Orange Pi Zero 2 点亮与调试所需配件清单及供电、串口规格要求。
slug: accessories
sidebar_position: 2
---

# 准备需要的配件

## 配件清单

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议使用闪迪 TF 卡 |
| 电源 | Type-C **5V/2A**(5V/3A 亦可) |
| 显示器与线材 | **Micro HDMI** 转 HDMI 线 + HDMI 显示器 |
| USB 键鼠 | 通过 USB 接口连接(Type-C 转 USB/扩展板) |
| 网线 | 可选,千兆网口 |
| 13Pin 扩展板(可选) | 扩展 USB×2、TV-OUT、音频、红外 |
| USB 转 TTL(可选) | 3.3V,调试串口,波特率 115200 |

## 电源要求

Type-C 5V/2A(5V/3A 亦可)。

:::warning
**只使用 5V 电源**:不要使用高于 5V 的适配器。供电不足会导致无法启动、反复重启或外设不稳定。
:::

## 串口模块要求

Orange Pi Zero 2 引出调试串口(UART-TX、UART-RX、GND),按官方手册位置接线。

使用 3.3V USB 转 TTL 模块,支持 115200 波特率即可。

板载双频 Wi-Fi 5 + 蓝牙 5.0 与千兆网口,无需另配无线模块;需要更多 USB、TV-OUT、音频输出或红外时配 13Pin 扩展板。

下一步:[下载镜像与资料](/docs/products/zero-2/guide/download)。
