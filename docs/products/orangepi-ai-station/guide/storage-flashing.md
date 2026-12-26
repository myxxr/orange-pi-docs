---
title: 存储与系统烧录
description: AI Station 的 NVMe SSD、eMMC、TF 数据盘与 3 档拨码启动方式说明。
slug: storage-flashing
sidebar_position: 2
---

# 存储与系统烧录

AI Station 支持 NVMe SSD、eMMC 和 TF 卡三种存储，但只有 SSD 和 eMMC 可承担系统启动（具体可启动介质档位以官方手册拨码表为准），TF 卡明确不可用于启动。

## 存储硬件规格

| 存储介质 | 接口 / 容量规格 | 能否启动 OS |
| --- | --- | --- |
| NVMe SSD | **M.2 插座 ×1（2280 尺寸，PCIe 4.0 x4）**，支持 256GB / 512GB / 1TB / 2TB | 支持（配合拨码开关选择） |
| eMMC | 板载 eMMC，最大支持 **256GB** | 支持（配合拨码开关选择） |
| TF 卡 | 板载 TF 卡插槽 | **不支持启动操作系统**，仅作数据存储 |
| SPI Flash（ROM） | **16MB** | 用于引导固件存放 |

## 安装 M.2 NVMe SSD

1. **拔掉 DC 12V 电源线**，打开外壳或 SSD 固定螺柱（视整机结构而定）。
2. 将 2280 尺寸的 M.2 NVMe SSD 斜插入 **M.2 PCIe 4.0 x4** 插槽并压平固定。
3. 注意选择 **NVMe（PCIe 协议）** 固态硬盘，最大支持 2TB 容量规格。

## 烧录系统镜像到 SSD / eMMC

官方系统为 **openEuler 22.03**。烧录方式需遵循 AI Station 专属用户手册（不同昇腾平台的底层烧录工具不同）：
- 若官方提供可在 PC 端直接写入镜像的方式（如硬盘盒 + balenaEtcher / 官方烧录工具），可先在外部电脑将 openEuler 镜像写入 NVMe SSD，再装回 AI Station。
- 若官方要求在板载系统中通过脚本或 USB 工具写入 eMMC，请严格按对应章节执行。
- 烧录完成后，**断电状态下**将板载 **3 档拨码开关**拨到 SSD（或 eMMC）对应的档位，再上电按开机键启动。

:::warning
**拨码开关档位不要猜**：3 档拨码开关的不同组合对应不同启动介质，具体哪一档对应 SSD、eMMC 或升级模式，请对照 AI Station 用户手册中的拨码表或主板丝印，不要照搬 AIpro 或 Kunpeng 的拨码组合。
:::

## TF 卡使用说明

TF 卡槽作为普通存储扩展使用。进入 openEuler 系统后可挂载为目录（例如 `/mnt/tfdata`），用于存放模型权重或推理输入数据，方便更换模型而不用重装系统盘。
