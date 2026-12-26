---
title: 显示与视频输出
description: Orange Pi 4 Pro 的 HDMI 2.0、MIPI DSI 显示接口与视频编解码能力说明。
slug: display
sidebar_position: 15
---

# Orange Pi 4 Pro 显示与视频输出

## 显示接口

| 接口 | 规格 |
| --- | --- |
| HDMI | HDMI TX 2.0,最高支持 4K@60fps |
| MIPI DSI | 1× 4-Lane MIPI-DSI |
| 视频解码 | 最高 8K@24fps H.265 / VP9 / AVS2 |
| 视频编码 | 最高 4K@30fps H.265 / H.264 |

## HDMI 输出

1. 使用标准 HDMI 线连接开发板与显示器,并把显示器输入源切到对应 HDMI 口。
2. 上电后若没有画面,先确认供电是否满足 5V/3A(5V/4A 亦可);供电不足是黑屏与反复重启的常见原因。
3. 仍无画面时,连接[调试串口](/docs/products/orangepi-4-pro/guide/serial-console)查看启动日志,确认系统是否正常启动。

排查步骤可对照[启动开发板](/docs/products/orangepi-4-pro/guide/boot)与[常见问题 FAQ(4 Pro)](/docs/products/orangepi-4-pro/guide/faq)。

## MIPI DSI 屏幕

- Orange Pi 4 Pro 提供 1 路 4-Lane MIPI-DSI 接口。不同屏幕的驱动、时序与排线定义不同,**必须使用与 Orange Pi 4 Pro 匹配的屏幕与转接板**,并按官方手册/屏幕说明接线。
- 排线插拔前请断开电源,注意 FPC 排线的方向与卡扣,避免插反或折损。
- 部分屏幕可能需要设备树或启动参数配置才能点亮,请以屏幕配套说明与官方手册为准。

:::warning
**带电插拔排线可能短路烧毁主板或屏幕**。接线、改装外壳或更换屏幕前,务必先拔掉 Type-C 电源。
:::

## 视频能力说明

8K/4K 视频解码能力指硬件 VPU 支持的格式与帧率上限,实际播放效果还取决于系统镜像、播放器、内存容量与显示器能力。参数以[硬件规格](/docs/products/orangepi-4-pro/basics/hardware-specs)与官方手册为准。

## 下一步

- [硬件规格](/docs/products/orangepi-4-pro/basics/hardware-specs)
- [调试串口](/docs/products/orangepi-4-pro/guide/serial-console)
- [快速上手](/docs/products/orangepi-4-pro/guide/quick-start)
