---
title: 准备需要的配件
description: Orange Pi 5 Pro 点亮与调试所需配件清单及供电、串口规格要求。
slug: accessories
sidebar_position: 2
---

# 准备需要的配件

## 配件清单

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议品牌卡 |
| 读卡器 | 用于把镜像写入 TF 卡 |
| 电源适配器 | Type-C **5V@5A** |
| 显示器与线材 | HDMI 线 + HDMI 显示器;也可用 MIPI DSI 屏幕 |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,千兆网口 |
| USB 转 TTL 模块 | 3.3V 电平,用于 40Pin 中的调试串口 |
| 散热风扇 | 5V 风扇(2Pin 1.25mm 接口) |
| 可选存储 | eMMC 模块或 M.2 NVMe / SATA SSD(与板载 SPI Flash 二选一) |

## 电源要求

开发板推荐使用 Type-C 5V@5A 电源适配器,**不支持 PD 协商**,只接受固定 5V 输入。

:::warning
**不要使用高于 5V 的电源**,也不要用电脑 USB 口供电。供电不足会导致无法启动、反复重启或外设不稳定。
:::

## 串口模块要求

调试串口为 3.3V TTL 电平,位于 40Pin 扩展口内,波特率 **1500000**。建议使用官方手册推荐的 CH340 等 3.3V USB 转 TTL 模块。

## 其他注意

- 需要使用 PoE+ 供电时,需另外购买 PoE+ HAT。
- 使用 eMMC 模块时,板载 SPI Flash 与 eMMC 插座为二选一(默认 SPI Flash 空贴)。

下一步:[下载镜像与资料](/docs/products/orangepi-5-pro/guide/download)。
