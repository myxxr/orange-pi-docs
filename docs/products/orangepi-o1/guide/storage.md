---
title: 存储与多盘扩展
description: Orange Pi O1 的 uSD、eMMC/SPI 二选一、NVMe 与 SATA 存储说明。
slug: storage
sidebar_position: 2
---

# 存储与多盘扩展

Orange Pi O1 同时提供了 **uSD、eMMC、SPI Flash、M.2 NVMe、SATA** 多种存储路径，选盘前先看清楚它们的互斥与接口限制。

## 存储路径详解

| 存储位 | 规格 | 关键限制 |
| --- | --- | --- |
| uSD（TF）卡槽 | 最大支持 **128GB** | 便携启动盘、系统烧录常用介质 |
| eMMC module 插槽 | 16 / 32 / 64 / 128GB 可选模块 | **与板载 SPI Flash 二选一**关系，需安装匹配接口的模块 |
| SPI Flash | 128Mb / 256Mb 可选 | 与 eMMC 模块二选一配置 |
| M.2 M-KEY 插槽 | 支持 **PCIe 3.0** NVMe SSD | 高速系统盘或大容量模型存储 |
| SATA 插槽 | 支持 **SATA 3.0** SSD | 适合 2.5 英寸 SATA 固态硬盘扩展 |

## 二选一配置的影响

官方参数表写明：「eMMC module (optional)…；SPI FLASH…；（eMMC 与 SPI flash 为二选一）」。
这意味着如果板子当前出厂配置焊有 SPI Flash（未装 eMMC），你加购 eMMC 模块前，应确认硬件贴装配置及启动顺序，或参考官方手册确认二者如何切换；不要在没有核对硬件状态的情况下盲目刷写 SPI Flash。

## 安装 NVMe SSD

1. 关闭电源并拔掉 Type-C 电源线。
2. 找到 **M.2 M-KEY** 插槽（用于 NVMe SSD），将 2280（或插槽支持长度）的 PCIe NVMe SSD 斜插入插槽并用螺丝固定。
3. 注意不要把 M.2 B-KEY（用于 4G/5G 通信模块的插槽）当成 M-KEY SSD 插槽使用。

## 连接 SATA SSD

板载提供 SATA 3.0 接口（支持 SATA 3.0 固态硬盘）。SATA 硬盘通常还需要独立供电线（若为板载电源座子请按丝印接入），安装好后进入 Linux 用 `lsblk` 查看 SATA 盘符（一般为 `/dev/sda`）并进行分区挂载。
