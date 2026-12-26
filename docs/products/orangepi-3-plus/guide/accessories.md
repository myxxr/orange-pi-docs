---
title: 准备需要的配件
description: Orange Pi 3 Plus 点亮与调试所需配件清单及规格要求。
slug: accessories
sidebar_position: 2
---

# 准备需要的配件

## 配件清单

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议品牌卡 |
| 读卡器 | 用于把镜像写入 TF 卡 |
| 电源适配器 | Type-C **5V/3A** |
| 显示器与线材 | HDMI 线 + HDMI 显示器;也可用 MIPI DSI 屏幕 |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,板载千兆网口 |
| USB 转 TTL 模块 | 3.3V 电平,用于查看启动 Log |
| 可选存储 | eMMC(16/32/64/128GB)或 SPI Flash 128Mb(二选一) |

## 电源要求

开发板推荐使用 Type-C 5V/3A 电源适配器。

:::warning
**不要使用高于 5V 的电源**,也不要仅依靠电脑 USB 口供电。供电不足会导致无法启动、反复重启或启动卡住。
:::

## 串口模块要求

调试串口使用 3.3V TTL 电平,请确认 USB 转 TTL 模块工作在 3.3V。

:::note
**手册说明**:Orange Pi 3 Plus 的官方用户手册 PDF 未收录在当前资料库中,串口波特率、按键操作等细节请以官网对应型号的用户手册为准。
:::

下一步:[下载镜像与资料](/docs/products/orangepi-3-plus/guide/download)。
