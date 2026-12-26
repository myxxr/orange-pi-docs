---
title: 存储与启动介质
description: Orange Pi 3 LTS 的板载存储与启动介质说明。
slug: storage
sidebar_position: 10
---

# Orange Pi 3 LTS 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| 板载 eMMC | 8GB | 板载 Flash,不可更换 |
| TF 卡槽 | MicroSD | 常用启动与扩容介质 |


Orange Pi 3 LTS **没有** M.2 插槽与可更换的 eMMC 模块接口;板载 8GB eMMC 内容以实际批次为准。

## TF 卡

- 使用 8GB 及以上、Class 10 及以上的品牌卡。
- 系统镜像写入 TF 卡即可启动,方法见[镜像烧录](/docs/products/orangepi-3-lts/guide/flashing)。

## 存储注意事项

:::warning
**核对设备节点**:`lsblk` 中的设备名称容易混淆。格式化(`mkfs`)、分区或写入镜像前请按容量确认目标设备,避免误删系统盘。
:::

## 下一步

- [镜像烧录](/docs/products/orangepi-3-lts/guide/flashing)
- [供电方式](/docs/products/orangepi-3-lts/guide/power)
- [常见问题 FAQ](/docs/products/orangepi-3-lts/guide/faq)
