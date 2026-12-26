---
title: 准备需要的配件
description: Orange Pi 5 Ultra 点亮与调试所需配件清单及供电、串口规格要求。
slug: accessories
sidebar_position: 2
---

# 准备需要的配件

## 配件清单

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议品牌卡 |
| 电源 | Type-C **5V@5A**(手册也写 5V/4A 或 5V/5A),不支持 PD 协商 |
| 显示器与线材 | HDMI 线 + HDMI 显示器;另有 HDMI 输入与 MIPI DSI |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,2.5G 网口 |
| USB 转 TTL(可选) | 3.3V,调试 UART 在 40Pin 内,波特率 1500000 |
| 散热风扇 | 5V 2Pin 1.25mm 接口 |

## 电源要求

Type-C 5V@5A(手册也写 5V/4A 或 5V/5A)。

:::warning
**只使用 5V 电源**:不要使用高于 5V 的适配器。供电不足会导致无法启动、反复重启或外设不稳定。
:::

## 串口模块要求

调试 UART 包含在 40Pin 扩展口内,没有独立的 3Pin 调试座;请按官方手册 40Pin 引脚图找到 GND、TX、RX 引脚。

建议使用 3.3V USB 转 TTL 模块(如 CH340 等),模块需支持 1500000 波特率。

板载 Wi-Fi 6E + BT 5.3,无需另配无线模块;需要 HDMI 输入时准备 HDMI 线即可。

下一步:[下载镜像与资料](/docs/products/orangepi-5-ultra/guide/download)。
