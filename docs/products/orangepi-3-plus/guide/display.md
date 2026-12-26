---
title: 显示与视频输出
description: Orange Pi 3 Plus 的 HDMI 2.0、MIPI DSI、TVOUT 显示与摄像头接口说明。
slug: display
sidebar_position: 11
---

# Orange Pi 3 Plus 显示与视频输出

## 显示与摄像头接口

| 接口 | 规格 |
| --- | --- |
| HDMI | 1× HDMI 2.0,最高 4K@60fps |
| MIPI DSI | 1× 2-Lane(通过 FPC 连接器) |
| TVOUT | 模拟电视输出 |
| 摄像头 | 1× 2-Lane MIPI CSI(无内置 ISP) |
| 音频 | 3.5mm 耳机孔输出;HDMI 音频输出 |

## HDMI 输出

- 标准 HDMI 线连接显示器,上电后确认显示器输入源正确。
- 若无画面,先检查电源是否为 5V/3A,再连接[调试串口](/docs/products/orangepi-3-plus/guide/serial-console)查看日志。

## MIPI DSI 屏幕

- 1 路 2-Lane MIPI DSI,通过 FPC 连接器;需使用与 Orange Pi 3 Plus 匹配的屏幕与排线,驱动与时序以官方手册/屏幕说明为准。
- 插拔 FPC 排线前请断电。

## 摄像头注意

- 该 MIPI CSI 接口为 2-Lane,且**没有内置 ISP**,摄像头驱动与图像处理方式请参考官方资料与所用系统镜像说明。

:::warning
**带电插拔排线可能烧毁主板或屏幕**。接线或更换屏幕前请先断开电源。
:::

更多见[快速上手](/docs/products/orangepi-3-plus/guide/quick-start)与[常见问题 FAQ](/docs/products/orangepi-3-plus/guide/faq)。
