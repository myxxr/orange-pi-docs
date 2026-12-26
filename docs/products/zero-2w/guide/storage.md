---
title: 存储与启动介质
description: Orange Pi Zero 2W 的 TF 卡与 SPI Flash 存储说明。
slug: storage
sidebar_position: 10
---

# Orange Pi Zero 2W 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽 | MicroSD | 主要启动介质 |
| SPI Flash | 16MB | 出厂自带微型 Linux 系统 |

Orange Pi Zero 2W **没有** eMMC 与 NVMe 接口。

## TF 卡

- 使用 8GB 及以上、Class 10 及以上的品牌卡;官方 Wiki 建议使用 **闪迪** 品牌 TF 卡,非闪迪卡有启动卡住或 `reboot` 异常的报告。
- Linux 镜像用 balenaEtcher 或 Win32Diskimager 写入;Android 镜像必须用 PhoenixCard 4.2.8(Windows),详见[镜像烧录](/docs/products/zero-2w/guide/flashing)。

## SPI Flash

- 板载 16MB SPI Flash 出厂自带微型 Linux 系统:未插 TF 卡上电时,绿灯也会闪烁(内核启动后)。
- 如果 SPI Flash 被清空,未插 TF 卡时上电只会看到红灯常亮。
- 日常使用以 TF 卡系统为准,不要随意擦写 SPI Flash。

:::warning
**区分介质**:Zero 2W 不支持 eMMC / NVMe 启动;不要按 5 系列的方式寻找 eMMC 烧录入口。
:::

## 下一步

- [镜像烧录](/docs/products/zero-2w/guide/flashing)
- [供电方式](/docs/products/zero-2w/guide/power)
- [常见问题 FAQ](/docs/products/zero-2w/guide/faq)
