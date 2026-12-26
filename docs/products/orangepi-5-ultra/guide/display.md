---
title: 显示与视频输出
description: Orange Pi 5 Ultra 的显示接口与视频输出说明。
slug: display
sidebar_position: 11
---

# Orange Pi 5 Ultra 显示与视频输出

## 显示接口

| 接口 / 能力 | 规格 |
| --- | --- |
| HDMI 输出 | 1× HDMI 2.1,最高 8K@60fps |
| HDMI 输入 | 1× HDMI 2.0 输入,最高 4K@60fps |
| MIPI DSI | 1× MIPI DSI TX 4-Lane |
| 摄像头 | 2× MIPI CSI 4-Lane;1× MIPI D-PHY RX 4-Lane |


HDMI 输入接口可用于采集外部 HDMI 信号;与 HDMI 输出接口注意区分丝印。

## 接线与排查

- 按型号使用正确的线缆(HDMI / Micro HDMI / Mini HDMI);上电后确认显示器输入源正确。
- 若无画面,先检查电源是否满足要求,再连接[调试串口](/docs/products/orangepi-5-ultra/guide/serial-console)查看启动日志。

:::warning
带电插拔排线可能烧毁主板或屏幕。接线或更换屏幕前请先拔掉 Type-C 电源。
:::

更多见[快速上手](/docs/products/orangepi-5-ultra/guide/quick-start)与[常见问题 FAQ](/docs/products/orangepi-5-ultra/guide/faq)。
