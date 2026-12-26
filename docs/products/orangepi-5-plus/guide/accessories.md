---
title: 准备需要的配件
description: Orange Pi 5 Plus 点亮与调试所需配件清单及供电、串口规格要求。
slug: accessories
sidebar_position: 2
---

# 准备需要的配件

## 配件清单

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议品牌卡 |
| 读卡器 | 用于把镜像写入 TF 卡 |
| 电源适配器 | Type-C **5V@4A**(5V/5A 亦可) |
| 显示器与线材 | HDMI 线 + HDMI 显示器;也可用 Type-C 转 HDMI |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,双 2.5G 网口有线更稳定 |
| USB 转 TTL 模块 | 3.3V 电平,用于查看启动 Log |
| 散热风扇 | 5V 风扇(2Pin 1.25mm 接口) |
| 可选存储 | eMMC 模块(16–256GB)或 M.2 NVMe SSD(2280) |

## 电源要求

开发板推荐使用 Type-C 5V/4A(或 5V/5A)电源适配器,**不支持 PD 协商**,只接受固定 5V 输入。

:::warning
**不要使用高于 5V 的电源**,也不要用电脑 USB 口或普通手机充电头(无 PD 时通常仅 5V/2A)供电。供电不足会导致无法启动、反复重启或外设不稳定。
:::

## 串口模块要求

调试串口使用 3.3V TTL 电平,官方手册建议使用 **CH340** 芯片的 USB 转 TTL 模块,不要使用 CP2102、PL2303 类型;模块需支持 **1500000** 波特率。

:::note
**适用型号**:以上要求针对 Orange Pi 5 Plus(RK3588)。其他型号的电源、排针与串口波特率不同,请查看对应型号页面。
:::

下一步:[下载镜像与资料](/docs/products/orangepi-5-plus/guide/download)。
