---
title: 镜像烧录
description: AIpro 20T 的 TF、eMMC、NVMe、SATA SSD 及 OpenHarmony TF 烧录方法。
slug: flashing
sidebar_position: 2
---

# 镜像烧录

AIpro 20T 支持烧录 Linux（Ubuntu / openEuler）与 OpenHarmony 镜像。Linux 支持从 TF、eMMC、NVMe SSD、SATA SSD 启动，**不支持 USB 启动**。

## 烧录到 TF 卡

Linux 与 OpenHarmony 镜像写入 TF 卡都使用 **balenaEtcher**（Windows 下 Linux 也可用 Win32Diskimager）：

1. 准备 TF 卡：Linux 建议 64GB 左右品牌 Class 10 卡；**OpenHarmony 官方手册要求 64GB 或更大容量、Class 10 及以上**。
2. 打开 balenaEtcher（若提示权限错误，右键“以管理员身份运行”），Flash from file 选择下载解压后的镜像。
3. Select target 选中 TF 卡，点击 Flash! 等待完成。
4. 插卡后将拨码开关设为 **TF 卡（左、右、左）**，断电重上电启动。

## 烧录到 eMMC

官方手册采用**通过 TF 卡内 Linux 系统烧录 eMMC** 的方法：

1. 安装匹配的 eMMC 模块（32/64/256GB）。
2. 先用 TF 卡启动进入 Linux。
3. 上传 Linux 镜像压缩包到该系统中（`.xz` 格式可不解压）。
4. 使用系统**预装的 balenaEtcher** 选择镜像，目标设备选择 eMMC 节点（手册示例 `/dev/mmcblk0`，请以 `lsblk` 为准），点击 Flash!，输入密码 `Mind@123`。

## 烧录到 NVMe SSD / SATA SSD

官方手册分别提供 NVMe SSD（2.6 节）与 SATA SSD（2.7 节）烧录方法，可借助已启动系统的 balenaEtcher 写入 SSD。写入后将 3 个拨码开关设为 **左、左、右**（SATA 与 NVMe 拨码相同，由 `M2_TYPE` 自动区分）并断电重启。

## OpenHarmony 镜像烧录

- 烧录到 TF 卡：使用 balenaEtcher 按上述步骤写入 OpenHarmony 镜像（64GB+ TF 卡）。
- 官方手册还提供基于 Windows / Ubuntu 将 OpenHarmony 写入 TF 的完整流程，以及 NVMe/存储介质配合要求。

:::warning
**OpenHarmony 启动前需更新 NPU Firmware**：默认固件不支持 OpenHarmony 启动，直接上电会在串口打印启动异常。更新方法见[固件与 OpenHarmony](/docs/products/orangepi-aipro-20t/guide/firmware-openharmony)。若镜像与当前 Firmware 不匹配，请先按手册切换固件再启动。
:::
