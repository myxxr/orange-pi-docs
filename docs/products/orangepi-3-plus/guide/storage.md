---
title: 存储与启动介质
description: Orange Pi 3 Plus 的 TF 卡、eMMC / SPI Flash 存储说明。
slug: storage
sidebar_position: 10
---

# Orange Pi 3 Plus 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽 | MicroSD | 常用启动介质 |
| eMMC | 16/32/64/128GB | 板载或模块 |
| SPI Flash | 128Mb | 板载或模块 |

**eMMC 与 SPI Flash 二选一**。Orange Pi 3 Plus 无 M.2 NVMe 接口。

## TF 卡

- 使用 8GB 及以上、Class 10 及以上的品牌卡。
- Linux 镜像写入 TF 卡即可启动,方法见[镜像烧录](/docs/products/orangepi-3-plus/guide/flashing)。

## eMMC / SPI Flash

- eMMC 与 SPI Flash 二选一,购买或切换时需确认所持版本的配置。
- 修改硬件存储配置与烧录 eMMC 的方法请以官网用户手册为准,不要套用 Orange Pi 3B 或 5 系列的操作。

:::warning
**不要随意擦写 SPI Flash**:SPI Flash 存放引导固件,误操作可能导致无法启动。
:::

## 下一步

- [镜像烧录](/docs/products/orangepi-3-plus/guide/flashing)
- [供电方式](/docs/products/orangepi-3-plus/guide/power)
- [常见问题 FAQ](/docs/products/orangepi-3-plus/guide/faq)
