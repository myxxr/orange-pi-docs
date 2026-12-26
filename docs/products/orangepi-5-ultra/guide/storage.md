---
title: 存储与启动介质
description: Orange Pi 5 Ultra 的板载存储与启动介质说明。
slug: storage
sidebar_position: 10
---

# Orange Pi 5 Ultra 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽 | MicroSD | 常用启动介质 |
| eMMC | eMMC 插座或板载 eMMC(二选一),32/64/128/256GB | 可按版本配置 |
| QSPI NOR Flash | 16MB | 存放引导固件 |
| M.2 M-KEY | NVMe SSD(PCIe 3.0 4-Lane;详情页亦提到 SATA SSD) | 高速大容量存储 |


## TF 卡

- 使用 8GB 及以上、Class 10 及以上的品牌卡。
- 系统镜像写入 TF 卡即可启动,方法见[镜像烧录](/docs/products/orangepi-5-ultra/guide/flashing)。

## 存储注意事项

:::warning
**核对设备节点**:`lsblk` 中的设备名称容易混淆。格式化(`mkfs`)、分区或写入镜像前请按容量确认目标设备,避免误删系统盘。
:::

## 下一步

- [镜像烧录](/docs/products/orangepi-5-ultra/guide/flashing)
- [供电方式](/docs/products/orangepi-5-ultra/guide/power)
- [常见问题 FAQ](/docs/products/orangepi-5-ultra/guide/faq)
