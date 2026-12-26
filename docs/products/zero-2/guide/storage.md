---
title: 存储与启动介质
description: Orange Pi Zero 2 的板载存储与启动介质说明。
slug: storage
sidebar_position: 10
---

# Orange Pi Zero 2 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽 | MicroSD | 主要启动介质 |
| SPI Flash | 2MB | 存放引导固件 |


Orange Pi Zero 2 **没有** eMMC 与 NVMe 接口;系统运行在 TF 卡上,不要随意擦写 2MB SPI Flash。

## TF 卡

- 使用 8GB 及以上、Class 10 及以上的品牌卡。
- 系统镜像写入 TF 卡即可启动,方法见[镜像烧录](/docs/products/zero-2/guide/flashing)。

## 存储注意事项

:::warning
**核对设备节点**:`lsblk` 中的设备名称容易混淆。格式化(`mkfs`)、分区或写入镜像前请按容量确认目标设备,避免误删系统盘。
:::

## 下一步

- [镜像烧录](/docs/products/zero-2/guide/flashing)
- [供电方式](/docs/products/zero-2/guide/power)
- [常见问题 FAQ](/docs/products/zero-2/guide/faq)
