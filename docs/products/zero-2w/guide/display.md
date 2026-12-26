---
title: 显示与视频输出
description: Orange Pi Zero 2W 的 Mini HDMI 与 24Pin 扩展 TV-OUT 显示输出说明。
slug: display
sidebar_position: 11
---

# Orange Pi Zero 2W 显示与视频输出

## 显示接口

| 接口 | 规格 |
| --- | --- |
| Mini HDMI | 1× Mini HDMI TX 2.0,最高 4K@60fps |
| TV-OUT | 通过 24Pin 扩展板输出模拟视频 |
| 音频 | Mini HDMI 输出;可通过 24Pin 扩展板输出音频 |

## Mini HDMI 输出

- 使用 **Mini HDMI 转 HDMI** 线连接显示器(注意不是 Micro HDMI,也不是标准 HDMI)。
- 上电后若没有画面,先确认显示器输入源、供电(5V/2A 或 5V/3A),再用[调试串口](/docs/products/zero-2w/guide/serial-console)查看启动日志。

## TV-OUT 与 24Pin 扩展板

- 通过 24Pin 扩展板可输出 TV-OUT 模拟视频与音频,并扩展 USB 2.0×2、100M 以太网、红外接收与按键。
- 扩展板通过排线连接,插拔前请断电并注意方向。

:::warning
**带电插拔排线或扩展板可能损坏主板**。接线或更换显示线前请先拔掉 Type-C 电源。
:::

更多见[快速上手](/docs/products/zero-2w/guide/quick-start)与[常见问题 FAQ](/docs/products/zero-2w/guide/faq)。
