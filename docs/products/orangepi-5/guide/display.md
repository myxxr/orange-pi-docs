---
title: 显示与视频输出
description: Orange Pi 5 的 HDMI 2.1、Type-C DP 与 MIPI D-PHY 显示输出说明。
slug: display
sidebar_position: 11
---

# Orange Pi 5 显示与视频输出

## 显示接口

| 接口 | 规格 |
| --- | --- |
| HDMI 输出 | HDMI 2.1,最高 8K@60Hz |
| DP 输出 | DP 1.4(与 Type-C USB 3.1 复用),最高 8K@30Hz |
| MIPI 显示 | 2× MIPI D-PHY TX 4-Lane,最高可配置 4K@60Hz |
| 摄像头 | MIPI CSI 4-Lane;2× MIPI D-PHY RX 4-Lane |

## HDMI 输出

- 使用标准 HDMI 线连接显示器,上电后在显示器上切换对应输入源。
- 若无画面,优先检查电源是否为 5V/4A 并插在正确的 Type-C 口(见[供电方式](/docs/products/orangepi-5/guide/power)),再连接[调试串口](/docs/products/orangepi-5/guide/serial-console)查看日志。

## Type-C DP 输出

- Type-C 口支持 DP 1.4 输出,需要支持视频输出的 Type-C 线缆。
- 注意 Orange Pi 5 有两个外观相同的 Type-C 口,只有右边那个是电源口,另一个(中间)无供电功能。

## MIPI 显示与摄像头

- 2 路 MIPI D-PHY TX 与 MIPI CSI/RX 接口需搭配匹配的屏幕/摄像头模块与排线,具体 Lane 配置与驱动以官方手册为准。
- 插拔 FPC 排线前请断电。

:::warning
**带电插拔排线可能烧毁主板或屏幕**。接线或更换屏幕前请先断开电源。
:::

更多见[快速上手](/docs/products/orangepi-5/guide/quick-start)与[常见问题 FAQ](/docs/products/orangepi-5/guide/faq)。
