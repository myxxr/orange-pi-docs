---
title: 存储与启动介质
description: Orange Pi 5 的 TF 卡、M.2 NVMe / SATA SSD 与 SPI Flash 说明。
slug: storage
sidebar_position: 10
---

# Orange Pi 5 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽 | MicroSD | 常用启动介质 |
| M.2 M-KEY | PCIe 2.0 x1,NVMe SSD | 可外接 NVMe SSD |
| SATA SSD | 见官方手册烧录章节 | 通过官方提供的流程使用 |
| SPI Flash | 16MB | 存放引导固件 |

Orange Pi 5 **没有 eMMC 模块接口**。

## TF 卡

- 使用 8GB 及以上、Class 10 及以上的品牌卡。
- Linux 镜像写入 TF 卡后即可启动,方法见[镜像烧录](/docs/products/orangepi-5/guide/flashing)。

## NVMe / SATA SSD

- 使用 M.2 NVMe SSD 时,先关机断电再安装 SSD。
- 可通过 `lsblk` 查看识别情况:

```bash
lsblk
```

- 官方手册提供 SPI Flash + NVMe SSD、SPI Flash + SATA SSD 以及 SPI Flash + USB 存储等烧录方式,详见[镜像烧录](/docs/products/orangepi-5/guide/flashing)。

:::warning
**核对设备节点**:`lsblk` 中的设备名可能混淆。格式化(`mkfs`)、分区或写入镜像前请确认目标设备,避免误删系统盘。
:::

## SPI Flash

SPI Flash 存放引导固件,不要随意擦写。若需清空或重写,按官方手册操作并提前准备可恢复镜像。

## 下一步

- [镜像烧录](/docs/products/orangepi-5/guide/flashing)
- [供电方式](/docs/products/orangepi-5/guide/power)
- [常见问题 FAQ](/docs/products/orangepi-5/guide/faq)
