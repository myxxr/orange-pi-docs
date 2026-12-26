---
title: 准备需要的配件
description: Orange Pi Zero 2W 点亮与调试所需配件清单及供电、串口规格要求。
slug: accessories
sidebar_position: 2
---

# 准备需要的配件

## 配件清单

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;官方建议使用闪迪品牌 TF 卡 |
| 读卡器 | 用于把镜像写入 TF 卡 |
| 电源适配器 | Type-C **5V/2A**(5V/3A 亦可) |
| 显示器与线材 | **Mini HDMI** 转 HDMI 线 + HDMI 显示器 |
| USB 键鼠 | Type-C 转 USB 转接头 |
| 24Pin 扩展板(可选) | 扩展 USB 2.0×2、100M 网口、红外、音频、TV-OUT、按键 |
| USB 转 TTL 模块 | 3.3V 电平,用于查看启动 Log(波特率 115200) |
| 散热 | 高负载建议加散热片 |

## 电源要求

开发板支持 Type-C 5V/2A(5V/3A 亦可)供电,**板上两个 Type-C 接口都可以供电**。

:::warning
**不要使用高于 5V 的电源**;外设较多时建议使用 5V/3A 电源。
:::

## TF 卡注意

官方 Wiki 特别说明:使用非闪迪品牌 TF 卡时,有用户反馈系统启动卡住或 `reboot` 异常,更换闪迪 TF 卡后解决。建议直接使用闪迪等正规品牌 Class 10 卡。

## 串口模块要求

调试串口使用 3.3V TTL 电平,波特率 **115200**。

:::note
**适用型号**:以上要求针对 Orange Pi Zero 2W(全志 H618)。它没有板载 RJ45 网口,需要有线网络时请配 24Pin 扩展板。
:::

下一步:[下载镜像与资料](/docs/products/zero-2w/guide/download)。
