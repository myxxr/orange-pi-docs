---
title: 存储与启动介质
description: Orange Pi 5 Pro 的 TF 卡、eMMC / SPI Flash、M.2 NVMe / SATA SSD 说明。
slug: storage
sidebar_position: 10
---

# Orange Pi 5 Pro 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽 | MicroSD | 常用启动介质 |
| eMMC 插座 | 支持 eMMC 模块 | 与板载 SPI Flash 二选一 |
| SPI Flash | 默认空贴 | eMMC 插座与板载 SPI Flash 二选一 |
| M.2 M-KEY | NVMe SSD 或 SATA SSD | 高速大容量存储 |

## TF 卡

- 使用 8GB 及以上、Class 10 及以上的品牌卡。
- Linux/Android 镜像写入 TF 卡即可启动,方法见[镜像烧录](/docs/products/orangepi-5-pro/guide/flashing)。

## eMMC / SPI Flash

- eMMC 模块与板载 SPI Flash 为**二选一**配置,SPI Flash 默认空贴。
- 安装 eMMC 模块前请断电;烧录到 eMMC 的方法见官方手册与[镜像烧录](/docs/products/orangepi-5-pro/guide/flashing)。

## M.2 NVMe / SATA SSD

- M.2 M-KEY 插槽支持 NVMe SSD 或 SATA SSD,安装前先关机断电。
- 系统识别后用 `lsblk` 查看:

```bash
lsblk
```

:::warning
**核对设备节点**:`lsblk` 中的 TF 卡、eMMC、SSD 名称容易混淆。格式化(`mkfs`)、分区或写入镜像前请按容量确认目标设备,避免误删系统盘。
:::

## 下一步

- [镜像烧录](/docs/products/orangepi-5-pro/guide/flashing)
- [供电方式](/docs/products/orangepi-5-pro/guide/power)
- [常见问题 FAQ](/docs/products/orangepi-5-pro/guide/faq)
