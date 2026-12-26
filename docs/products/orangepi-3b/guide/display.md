---
title: 显示与视频输出
description: Orange Pi 3B 的 HDMI 2.0、MIPI DSI、eDP 显示接口与视频编解码能力。
slug: display
sidebar_position: 11
---

# Orange Pi 3B 显示与视频输出

## 显示与视频

| 接口 / 能力 | 规格 |
| --- | --- |
| HDMI 输出 | 1× HDMI 2.0,最高 4K@60fps |
| MIPI DSI | 1× 2-Lane |
| eDP | 1× eDP 1.3,最高 2560×1600@60fps |
| 摄像头 | 1× MIPI CSI 2-Lane |
| 视频解码 | 4K@60fps H.265 / H.264 / VP9 |
| 视频编码 | 1080P@100fps H.265;1080P@60fps H.264 |

## HDMI 输出

- 标准 HDMI 线连接显示器,上电后确认显示器输入源正确。
- 若黑屏,先检查电源是否为 5V/3A,再连接[调试串口](/docs/products/orangepi-3b/guide/serial-console)(1500000)查看日志。

## MIPI DSI 与 eDP 屏幕

- MIPI DSI 为 2-Lane,支持特定 MIPI 屏幕(官方手册提供树莓派 5 寸屏等使用方法);eDP 1.3 最高 2560×1600@60fps。
- 不同屏幕的驱动、时序与排线定义不同,需使用匹配的屏幕与转接板,按官方手册/屏幕说明接线。
- 插拔 FPC 排线前请断电。

:::warning
**带电插拔排线可能烧毁主板或屏幕**。接线、换屏前请先断开电源。
:::

更多见[快速上手](/docs/products/orangepi-3b/guide/quick-start)与[常见问题 FAQ](/docs/products/orangepi-3b/guide/faq)。
