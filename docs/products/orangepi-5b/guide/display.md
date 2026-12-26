---
title: 显示与视频输出
description: Orange Pi 5B 的显示接口与视频输出说明。
slug: display
sidebar_position: 11
---

# Orange Pi 5B 显示与视频输出

## 显示接口

| 接口 / 能力 | 规格 |
| --- | --- |
| HDMI 输出 | HDMI 2.1,最高 8K@60Hz |
| DP 输出 | DP 1.4(与 Type-C USB3.1 复用),最高 8K@30Hz |
| MIPI 显示 | 2× MIPI D-PHY TX 4-Lane,最高 4K@60Hz |
| 摄像头 | MIPI CSI 4-Lane;2× MIPI D-PHY RX 4-Lane |




## 接线与排查

- 按型号使用正确的线缆(HDMI / Micro HDMI / Mini HDMI);上电后确认显示器输入源正确。
- 若无画面,先检查电源是否满足要求,再连接[调试串口](/docs/products/orangepi-5b/guide/serial-console)查看启动日志。

:::warning
带电插拔排线可能烧毁主板或屏幕。接线或更换屏幕前请先拔掉 Type-C 电源。
:::

更多见[快速上手](/docs/products/orangepi-5b/guide/quick-start)与[常见问题 FAQ](/docs/products/orangepi-5b/guide/faq)。
