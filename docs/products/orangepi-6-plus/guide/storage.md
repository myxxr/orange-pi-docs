---
title: 存储与双 NVMe 扩展
description: Orange Pi 6 Plus 的双 M.2 NVMe SSD、TF 卡与 64Mbit SPI Flash 存储说明。
slug: storage
sidebar_position: 2
---

# 存储与双 NVMe 扩展

Orange Pi 6 Plus 提供两个完整的 **M.2 KEY-M（2280）PCIe 4-Lane** SSD 插槽，非常适合组建高速本地存储。

## 板载存储资源

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| NVMe SSD 插槽 ×2 | M.2 KEY-M，2280 尺寸，PCIe 4-Lane | 可安装两块 NVMe 固态硬盘 |
| TF 卡插槽 | 板载 TF（MicroSD）卡槽 | 常用于安装测试镜像与便携启动 |
| SPI Flash | 64Mbit | 用于引导固件，非用户文件存储区 |

## 双 NVMe SSD 安装

1. **拔掉 Type-C 电源线**，确认主板完全断电。
2. 卸下 M.2 插槽上的固定螺柱/螺丝，将两块 NVMe SSD 金手指斜插入 KEY-M 槽内。
3. 下压 SSD 尾端并用螺丝固定，装回散热片或导热垫（若有）。

## Linux 下分区与挂载示例

启动系统后确认两块 SSD 的块设备名（通常为 `/dev/nvme0n1`、`/dev/nvme1n1`，**以 `lsblk` 实际显示为准**）：

```bash title="查看 NVMe 磁盘识别情况"
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT,MODEL
```

如果确认为新盘且盘内无重要数据，可格式化为 ext4 并挂载到数据目录：

:::danger
以下格式化命令会清空所选分区数据。执行 `mkfs.ext4` 前请反复核对 `/dev/nvmeXnY` 不是系统盘！
:::

```bash title="格式化并挂载新数据盘示例(路径务必按实际核对)"
sudo mkfs.ext4 -L data1 /dev/nvme1n1p1
sudo mkdir -p /mnt/data1
sudo mount /dev/nvme1n1p1 /mnt/data1
```

如需开机自动挂载，获取 UUID（`sudo blkid`）后写入 `/etc/fstab` 时务必写 UUID 而不要写易变的 `/dev/nvmeXn1`（因为双 NVMe 的编号顺序在重启后可能互换）。

## 关于 SPI Flash

SPI Flash 容量仅 64Mbit（8MB），用于存放引导程序。**不要自行擦写 SPI Flash 分区**，若固件升级请使用官方提供的固件包与升级说明。
