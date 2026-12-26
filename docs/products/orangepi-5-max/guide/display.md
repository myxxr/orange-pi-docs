---
title: 显示与视频输出
description: Orange Pi 5 Max 的双 HDMI 2.1 与 MIPI DSI 显示输出说明。
slug: display
sidebar_position: 11
---

# Orange Pi 5 Max 显示与视频输出

## 显示接口

| 接口 | 规格 |
| --- | --- |
| HDMI 输出 | 2× HDMI 2.1,最高 8K@60fps |
| MIPI DSI | 1× MIPI DSI TX 4-Lane |
| 摄像头 | 2× MIPI CSI 4-Lane;1× MIPI D-PHY RX 4-Lane |
| 音频 | 3.5mm 耳机孔(支持输入/输出)、板载 MIC、HDMI 2.1 eARC |

## HDMI 输出

- 双 HDMI 2.1 输出,最高 8K@60fps;接显示器时按接口丝印选择。
- 若上电无画面,先确认电源为足功率 5V,再检查显示器输入源,并用[调试串口](/docs/products/orangepi-5-max/guide/serial-console)查看日志。

## MIPI DSI 屏幕

- 1 路 4-Lane MIPI DSI 输出,需使用与 Orange Pi 5 Max 匹配的屏幕与转接板。
- 插拔 FPC 排线前请断电,注意方向与卡扣。

:::warning
**带电插拔排线可能烧毁主板或屏幕**。接线或更换屏幕前请先拔掉 Type-C 电源。
:::

## 摄像头

- 2× MIPI CSI 4-Lane 摄像头接口,另有 1× MIPI D-PHY RX 4-Lane;驱动与接线以官方手册为准。

更多见[快速上手](/docs/products/orangepi-5-max/guide/quick-start)与[常见问题 FAQ](/docs/products/orangepi-5-max/guide/faq)。
