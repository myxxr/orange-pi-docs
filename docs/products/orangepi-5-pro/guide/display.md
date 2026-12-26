---
title: 显示与视频输出
description: Orange Pi 5 Pro 的 HDMI 2.1、HDMI 2.0 与 MIPI DSI 显示输出说明。
slug: display
sidebar_position: 11
---

# Orange Pi 5 Pro 显示与视频输出

## 显示接口

| 接口 | 规格 |
| --- | --- |
| HDMI 2.1 | 最高 8K@60Hz |
| HDMI 2.0 | 最高 4K@60Hz |
| MIPI DSI | 4-Lane,最高 4K@60Hz |
| 摄像头 | 2× MIPI CSI 4-Lane |

## HDMI 输出

- 板上有两个 HDMI 输出口:HDMI 2.1(8K@60)与 HDMI 2.0(4K@60),接显示器时按接口丝印选择。
- 若上电无画面,先确认电源为 5V@5A,检查显示器输入源,再用[调试串口](/docs/products/orangepi-5-pro/guide/serial-console)查看启动日志。

## MIPI DSI 屏幕

- 1 路 4-Lane MIPI DSI,最高 4K@60Hz,需使用与 Orange Pi 5 Pro 匹配的屏幕与转接板。
- 插拔 FPC 排线前请断电,注意方向与卡扣。

:::warning
**带电插拔排线可能烧毁主板或屏幕**。接线或更换屏幕前请先拔掉 Type-C 电源。
:::

## 摄像头

- 2× MIPI CSI 4-Lane 摄像头接口,支持双摄像头;驱动与接线以官方手册为准。

更多见[快速上手](/docs/products/orangepi-5-pro/guide/quick-start)与[常见问题 FAQ](/docs/products/orangepi-5-pro/guide/faq)。
