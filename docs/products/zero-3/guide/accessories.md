---
title: 准备需要的配件
description: Orange Pi Zero 3 点亮与调试所需配件清单及供电、串口规格要求。
slug: accessories
sidebar_position: 2
---

# 准备需要的配件

## 配件清单

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议品牌卡 |
| 读卡器 | 用于把镜像写入 TF 卡 |
| 电源适配器 | Type-C **5V/2A**(5V/3A 亦可) |
| 显示器与线材 | **Micro HDMI** 转 HDMI 线 + HDMI 显示器 |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,板载千兆网口 |
| 13Pin 扩展板 | 可选,扩展 USB 2.0 HOST×2、TV-OUT、音频、红外接收 |
| USB 转 TTL 模块 | 3.3V 电平,用于查看启动 Log(波特率 115200) |
| 散热 | 高负载建议加散热片 |

## 电源要求

开发板推荐使用 Type-C **5V/2A**(5V/3A 亦可)电源适配器。

:::warning
**不要使用高于 5V 的电源**,也不建议仅依靠电脑 USB 口供电(外设较多时不稳定)。
:::

## 串口模块要求

调试串口使用 3.3V TTL 电平,模块需支持 **115200** 波特率。接线时模块 TX 接开发板 RX、RX 接开发板 TX;如果无输出可交换 TX/RX 再试。

## 13Pin 扩展板注意

- 13Pin 扩展板可扩展 USB 2.0 HOST×2、TV-OUT、LINE OUT、IR-RX 与 3 个 GPIO。
- **Zero 3 的 13Pin 接口不支持麦克风**,扩展板上的 MIC 在 Zero 3 上不可用。
- 插入扩展板时注意方向,不要插反;插拔前断电。

:::note
**适用型号**:以上要求针对 Orange Pi Zero 3(全志 H618)。其他型号的电源与串口波特率不同。
:::

下一步:[下载镜像与资料](/docs/products/zero-3/guide/download)。
