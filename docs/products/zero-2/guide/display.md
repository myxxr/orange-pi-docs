---
title: 显示与视频输出
description: Orange Pi Zero 2 的显示接口与视频输出说明。
slug: display
sidebar_position: 11
---

# Orange Pi Zero 2 显示与视频输出

## 显示接口

| 接口 / 能力 | 规格 |
| --- | --- |
| Micro HDMI 输出 | Micro HDMI 2.0a,最高 4K@60fps |
| TV 输出 | TV CVBS 输出(通过 13Pin 扩展板,PAL/NTSC) |
| 音频 | Micro HDMI 输出;3.5mm 音频口(通过 13Pin 扩展板) |


通过 13Pin 扩展板可输出 TV CVBS 模拟视频与 3.5mm 音频。

## 接线与排查

- 按型号使用正确的线缆(HDMI / Micro HDMI / Mini HDMI);上电后确认显示器输入源正确。
- 若无画面,先检查电源是否满足要求,再连接[调试串口](/docs/products/zero-2/guide/serial-console)查看启动日志。

:::warning
带电插拔排线或扩展板可能烧毁主板或屏幕。接线前请先拔掉 Type-C 电源。
:::

更多见[快速上手](/docs/products/zero-2/guide/quick-start)与[常见问题 FAQ](/docs/products/zero-2/guide/faq)。
