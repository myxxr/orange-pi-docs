---
title: 存储与启动介质
description: Orange Pi 3B 的 TF 卡、eMMC 模块、M.2 NVMe / SATA SSD 与 SPI Flash 说明。
slug: storage
sidebar_position: 10
---

# Orange Pi 3B 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽 | MicroSD | 常用启动介质 |
| eMMC 模块 | 16/32/64/128/256GB | 需安装到板载 eMMC 接口 |
| M.2 M-KEY | 可选,SATA3 或 PCIe 2.0 NVMe SSD | 需确认所购版本/模块类型 |
| SPI Flash | 16MB / 32MB | 存放引导固件 |

## TF 卡

- 8GB 及以上、Class 10 及以上的品牌卡。
- Linux 镜像写入 TF 卡即可启动,方法见[镜像烧录](/docs/products/orangepi-3b/guide/flashing)。

## eMMC 模块

- eMMC 为可选模块,安装/拆卸前须断电并拔掉 Type-C 电源。
- 官方手册提供 RKDevTool 与 dd 两种写入 eMMC 的方式,详见[镜像烧录](/docs/products/orangepi-3b/guide/flashing)。

## M.2 NVMe / SATA SSD

- M.2 M-KEY(可选)支持 SATA3 或 PCIe 2.0 NVMe SSD,需确认模块协议匹配。
- 安装 SSD 前先关机断电;系统识别后用 `lsblk` 查看:

```bash
lsblk
```

:::warning
**核对设备节点**:`lsblk` 中的 TF 卡、eMMC、SSD 名称容易混淆。格式化(`mkfs`)、分区或写入镜像前请按容量确认目标设备,避免误删系统盘。
:::

## SPI Flash

SPI Flash 存放引导固件,不要随意擦写;如需清空/重写,请按官方手册操作并提前准备可恢复镜像。

## 下一步

- [镜像烧录](/docs/products/orangepi-3b/guide/flashing)
- [供电方式](/docs/products/orangepi-3b/guide/power)
- [常见问题 FAQ](/docs/products/orangepi-3b/guide/faq)
