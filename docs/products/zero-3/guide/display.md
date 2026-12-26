---
title: 显示与视频输出
description: Orange Pi Zero 3 的 Micro HDMI 与 TV-OUT 显示输出说明。
slug: display
sidebar_position: 11
---

# Orange Pi Zero 3 显示与视频输出

## 显示接口

| 接口 | 规格 |
| --- | --- |
| Micro HDMI | Micro HDMI 2.0a,最高 4K@60fps |
| TV-OUT | 通过 13Pin 扩展板输出 CVBS(PAL/NTSC) |
| 音频 | Micro HDMI 输出;3.5mm 音频口(通过 13Pin 扩展板) |

## Micro HDMI 输出

- 使用 **Micro HDMI 转 HDMI** 线连接显示器;标准 HDMI 线插不进去,不要强行插入。
- 上电后若没有画面,先确认显示器输入源、线材与供电(官方要求 Type-C 5V/3A),再用[调试串口](/docs/products/zero-3/guide/serial-console)查看启动日志。

## TV-OUT 与 13Pin 扩展板

- 通过 13Pin 扩展板可输出 TV CVBS 信号(PAL/NTSC),用于连接老式电视;相关功能主要在 Android 系统下使用。
- 13Pin 扩展板还提供 USB 2.0 HOST×2、音频输出、红外接收与 3 个 GPIO。
- **Zero 3 的 13Pin 接口不支持麦克风**,扩展板上的 MIC 不可用;插拔扩展板注意方向并断电。

:::warning
**带电插拔排线或扩展板可能损坏主板**。接线或更换屏幕前请先拔掉 Type-C 电源。
:::

更多见[快速上手](/docs/products/zero-3/guide/quick-start)与[常见问题 FAQ](/docs/products/zero-3/guide/faq)。
