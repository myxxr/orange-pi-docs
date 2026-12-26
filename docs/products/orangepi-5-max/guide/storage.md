---
title: 存储与启动介质
description: Orange Pi 5 Max 的 TF 卡、eMMC、QSPI Flash 与 M.2 NVMe SSD 说明。
slug: storage
sidebar_position: 10
---

# Orange Pi 5 Max 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽 | MicroSD | 常用启动介质 |
| eMMC | 插座(默认)或板载 eMMC(可定制),32/64/128/256GB | 二选一 |
| QSPI NOR Flash | 16MB | 引导固件 |
| M.2 M-KEY | NVMe SSD(PCIe 3.0 4-Lane) | 高速大容量存储 |

## TF 卡

- 使用 8GB 及以上、Class 10 及以上的品牌卡。
- Linux 镜像写入 TF 卡即可启动,方法见[镜像烧录](/docs/products/orangepi-5-max/guide/flashing)。

## eMMC

- eMMC 插座(默认)与板载 eMMC(可定制)二选一,支持 32/64/128/256GB。
- 安装 eMMC 模块或改动硬件配置前请断电;烧录方法见官方手册与[镜像烧录](/docs/products/orangepi-5-max/guide/flashing)。

## M.2 NVMe SSD

- M.2 M-KEY 支持 NVMe SSD(PCIe 3.0 4-Lane),安装前先关机断电。
- 系统识别后用 `lsblk` 查看:

```bash
lsblk
```

:::warning
**核对设备节点**:`lsblk` 中的 TF 卡、eMMC、SSD 名称容易混淆。格式化(`mkfs`)、分区或写入镜像前请按容量确认目标设备。
:::

## QSPI Flash

QSPI NOR Flash 用于存放引导固件,不要随意擦写。

## 下一步

- [镜像烧录](/docs/products/orangepi-5-max/guide/flashing)
- [供电方式](/docs/products/orangepi-5-max/guide/power)
- [常见问题 FAQ](/docs/products/orangepi-5-max/guide/faq)
