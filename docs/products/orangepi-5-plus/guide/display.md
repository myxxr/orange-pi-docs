---
title: 显示与视频输出
description: Orange Pi 5 Plus 的双 HDMI、HDMI 输入、Type-C DP 与 MIPI DSI 显示接口说明。
slug: display
sidebar_position: 11
---

# Orange Pi 5 Plus 显示与视频输出

## 显示接口

| 接口 | 规格 |
| --- | --- |
| HDMI 输出 | 2× HDMI 2.1,最高 8K@60fps |
| Type-C DP 输出 | 1× Type-C(DP 1.4),最高 8K@30fps |
| HDMI 输入 | 1× HDMI 输入,最高 4K@60fps |
| MIPI DSI | 1× 4-Lane,最高 4K@60Hz |
| 摄像头 | 1× MIPI CSI 4-Lane |

官方资料说明该组合可支持最多四屏异显(实际能力以官方手册与所用系统为准)。

## HDMI 输出与输入

- 2 个 HDMI 输出口可接显示器/电视;上电后若无画面,确认显示器输入源与线材。
- HDMI 输入口用于把外部 HDMI 信号采集到开发板(如相机/机顶盒),需配合相应软件使用。

## Type-C DP 输出

- Type-C 口支持 DP 1.4 输出(与 USB 复用),需要使用支持视频输出的 Type-C 线缆。
- **注意区分电源口**:Orange Pi 5 Plus 有两个外观相同的 Type-C 接口,只有网口旁竖着的那个是电源口,另一个无供电功能。

## MIPI DSI 屏幕

- 提供 1 路 4-Lane MIPI DSI,需使用与 Orange Pi 5 Plus 匹配的屏幕与转接板。
- 插拔 FPC 排线前请断电,注意方向与卡扣。

:::warning
**带电插拔排线可能烧毁主板或屏幕**。接线、换屏前请先拔掉 Type-C 电源。
:::

更多见[快速上手](/docs/products/orangepi-5-plus/guide/quick-start)与[常见问题 FAQ](/docs/products/orangepi-5-plus/guide/faq)。
