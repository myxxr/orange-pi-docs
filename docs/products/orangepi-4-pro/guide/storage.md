---
title: 存储与启动介质
description: Orange Pi 4 Pro 的 TF 卡、eMMC 模块、M.2 NVMe SSD 与 SPI Flash 说明。
slug: storage
sidebar_position: 14
---

# Orange Pi 4 Pro 存储与启动介质

## 板载存储规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡槽(uSD) | 最高支持 128GB | 最常用的系统盘与启动介质；**启动优先级高于 eMMC** |
| eMMC 模块 | 可选 16GB / 32GB / 64GB / 128GB | 需安装到板载 eMMC 扩展接口 |
| M.2 M-KEY | PCIe 3.0 x1，支持 NVMe SSD | 大容量高速存储，配合 SPI Flash 引导启动 |
| SPI Flash | 128Mb(默认贴)/ 256Mb 可选 | 存放引导固件，不要随意擦写 |

## TF 卡

- 建议 8GB 以上、Class 10 及以上品牌卡。
- Linux 与 Android 镜像都可写入 TF 卡启动,烧录方法见[镜像烧录](/docs/products/orangepi-4-pro/guide/flashing)。
- 若出现烧录成功但无法启动,先换一张 Class 10 以上的品牌卡重试。

## eMMC 模块

- eMMC 为可选模块，购买时确认接口与 Orange Pi 4 Pro 匹配。
- **安装 eMMC 模块前必须断电并拔掉 Type-C 电源线**，带电插拔可能损坏模块或开发板。
- 首次启动 Linux 系统时，TF 卡上的 rootfs 会自动扩展到整张卡；eMMC 系统则是通过 `nand-sata-install` 整盘写入。
- Android 镜像写入 eMMC 的完整流程见[烧写 Android 镜像到 eMMC](/docs/products/orangepi-4-pro/guide/flash-android-emmc)。
- Linux 镜像写入 eMMC：插 TF 卡启动进入系统后运行 `sudo nand-sata-install`，选择 `2 Boot from eMMC - system on eMMC`，完整步骤见[烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme)。
- **启动优先级**：TF 卡高于 eMMC，只要插着带系统的 TF 卡就默认从 TF 卡启动；写完 eMMC 后需拔掉 TF 卡再上电。

## NVMe SSD

- 使用 M.2 M-KEY 接口，**PCIe 3.0 x1**。安装或更换 SSD 前先关机断电。
- 系统识别后可用以下命令查看：

```bash
lsblk
```

- 如只是把 NVMe 当作数据盘，可再用 `blkid` 查看分区并挂载；需要格式化时务必确认设备节点，`mkfs` 会清空该盘数据。
- 想让系统从 NVMe 启动，需要用 TF 卡启动后运行 `nand-sata-install`，选择 `4 Boot from SPI - system on SATA, USB or NVMe`，并把 bootloader 写入 SPI Flash，详见[烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme)。
- **兼容性**：官方手册说明 SPI Flash + NVMe 启动目前仅在樊想、广存的 SSD 上完成测试并确认可用，其他品牌（如金士顿等）可能存在兼容性问题；`1.0.6` 镜像更新记录提到已解决部分金士顿 NVMe SSD 启动失败问题，建议使用较新的镜像并优先选择已确认兼容的 SSD。

:::warning
**核对设备节点**：`lsblk` 中的设备名(TF 卡、eMMC、NVMe)容易混淆。执行分区、格式化或写入镜像前,请按容量与型号确认目标设备,避免误删系统盘。
:::

## SPI Flash

SPI Flash 存放引导固件（板载 SPI Flash 挂在 SPI0 上）。除非官方手册明确要求（如 `nand-sata-install` 选择 `4` 烧写 SPI Flash + NVMe 启动，或更新 U-Boot 时选择 `5 Install/Update the bootloader on SD/eMMC`），否则不要对其执行擦写操作；误操作可能导致开发板无法启动。

## 备份与扩容

- 系统配置完成后可用官方 `opi-bkimg` 脚本把整个系统备份为 `backup.img`，详见[系统备份与根分区扩容](/docs/products/orangepi-4-pro/guide/system-backup)。
- TF 卡首次启动会自动扩容 rootfs；如需手动调整大小可用 gparted，步骤同样见上述页面。

## 下一步

- [镜像烧录总览](/docs/products/orangepi-4-pro/guide/flashing)
- [启动开发板](/docs/products/orangepi-4-pro/guide/boot)
- [常见问题 FAQ(4 Pro)](/docs/products/orangepi-4-pro/guide/faq)
