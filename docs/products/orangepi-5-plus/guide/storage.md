---
title: 存储与启动介质
description: Orange Pi 5 Plus 的 TF 卡、eMMC 模块、M.2 NVMe SSD 与 SPI Flash 说明。
slug: storage
sidebar_position: 10
---

# Orange Pi 5 Plus 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽 | 最高支持 128GB | 常用启动介质 |
| eMMC 插座 | 支持 16/32/64/128/256GB eMMC 模块 | 需外接 eMMC 模块 |
| M.2 M-KEY | PCIe 3.0 x4,2280 NVMe SSD | 高速大容量存储 |
| SPI Flash | 16MB / 32MB | 存放引导固件 |
| 无线扩展 | M.2 E-KEY 2230 | Wi-Fi 6/BT 模块 |

## TF 卡

- 使用 8GB 及以上、Class 10 及以上的品牌卡。
- Linux 与 Android 均可写入 TF 卡启动,方法见[镜像烧录](/docs/products/orangepi-5-plus/guide/flashing)。

## eMMC 模块

- eMMC 为可选模块,安装/拆卸前须断电并拔掉 Type-C 电源线。
- Linux 可烧录到 eMMC;Android 可写入 eMMC,详见[镜像烧录](/docs/products/orangepi-5-plus/guide/flashing)。

## NVMe SSD

- M.2 2280 M-KEY(PCIe 3.0 x4),支持 NVMe SSD(官方资料标注最高约 2000MB/s)。
- 系统识别后可用 `lsblk` 查看设备:

```bash
lsblk
```

:::warning
**核对设备节点**:`lsblk` 中的 TF 卡、eMMC、NVMe 名称容易混淆。格式化(`mkfs`)、分区或写入镜像前请确认目标设备,避免误删系统盘。
:::

## SPI Flash

SPI Flash 用于存放引导固件。除非官方手册明确要求,不要擦写 SPI Flash;如需清空或重写,请按官方手册操作并提前准备可恢复的镜像。

## 下一步

- [镜像烧录](/docs/products/orangepi-5-plus/guide/flashing)
- [供电方式](/docs/products/orangepi-5-plus/guide/power)
- [常见问题 FAQ](/docs/products/orangepi-5-plus/guide/faq)
