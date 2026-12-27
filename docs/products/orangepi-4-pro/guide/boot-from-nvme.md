---
title: 从 NVMe 硬盘启动系统
description: 把 Linux 系统装到 M.2 NVMe SSD 并让板载 SPI Flash 引导启动的完整步骤：准备、分区、nand-sata-install、烧写 SPI 引导、验证与常见问题。
slug: boot-from-nvme
sidebar_position: 32
---

# 从 NVMe 硬盘启动系统

Orange Pi 4 Pro 板载 M.2 M-KEY 插槽（PCIe 3.0 x1），可以安装 NVMe SSD 并从它启动 Linux。官方手册给出的启动方式是 **SPI Flash 存放引导程序（bootloader）+ NVMe SSD 存放系统**：先用 TF 卡启动 Linux，再运行 `nand-sata-install` 把系统写入 NVMe 并把 bootloader 烧进 SPI Flash。

本文把手册 v1.4 第 3.37 节整理成可直接照着做的完整流程；与 eMMC 写入共通的细节见[烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme)。

## 开始前准备

| 项目 | 说明 |
| --- | --- |
| NVMe SSD | M.2 M-KEY 接口（PCIe 3.0 x1）。官方说明目前仅在**樊想、广存** SSD 上测试确认可用，金士顿等其他品牌可能有兼容性问题（`1.0.6` 镜像更新记录提到已解决部分金士顿 NVMe 启动失败问题） |
| TF 卡 | 已烧好 Linux 镜像（建议使用 `1.0.6` 及之后版本），用于先启动进入系统 |
| 电源 | 5V/3A Type-C 电源适配器 |

:::warning
**以下操作会清空 NVMe SSD 上的全部数据**。如果 SSD 里有旧数据，请先备份。写入和烧写 SPI Flash 的过程中不要断电。
:::

## 步骤一：安装 SSD 并从 TF 卡启动

1. **关机断电**，把 NVMe SSD 插入开发板的 M.2 M-KEY 插槽并固定好（不同长度规格按对应螺柱固定）。
2. 插入已烧好 Linux 镜像的 TF 卡，接 Type-C 电源开机，进入 TF 卡中的 Linux 系统。
3. 确认系统已经识别到 NVMe SSD：

```bash
lsblk
```

正常情况下能看到 `nvme0n1` 设备（例如 `nvme0n1   238.5G`）。如果看不到，关机重新插紧 SSD 后再试。

## 步骤二：准备系统（仅 Debian Bullseye 需要）

如果 TF 卡里是 **Debian 11 Bullseye**，官方手册建议在安装前先卸载 GPU 驱动，否则写入过程中可能出现系统崩溃或异常：

```bash
sudo service lightdm stop
sudo rmmod pvrsrvkm
```

Ubuntu Jammy 与 Debian Bookworm 不需要这一步。

## 步骤三：给 NVMe 创建分区

使用 `parted` 创建 GPT 分区表和一个从 32MiB 处开始、占满剩余空间的主分区：

```bash
sudo parted --script /dev/nvme0n1 mklabel gpt mkpart primary ext4 65536s 100%
```

- `mklabel gpt`：建立 GPT 分区表（会清空旧分区表）。
- `mkpart primary ext4 65536s 100%`：从第 65536 个扇区（32MiB）开始建一个 ext4 主分区，一直用到磁盘末尾。
- 执行后用 `lsblk` 应能看到 `nvme0n1p1`。

> 如果提示设备忙或已有挂载，确认没有其他程序占用 `/dev/nvme0n1`；**设备名必须是 `nvme0n1`，不要写错成 `mmcblk0`（TF 卡）或 `mmcblk1`（eMMC）**。

## 步骤四：用 nand-sata-install 写入系统并烧写 SPI 引导

1. 运行安装脚本：

```bash
sudo nand-sata-install
```

2. 在菜单中选择 **`4 Boot from SPI - system on SATA, USB or NVMe`**，回车。
3. 回车确认提示后，在警告处选择 `<Yes>`。
4. 选择文件系统类型（建议选 **ext4**；也可选 ext2 / ext3 / f2fs / btrfs）。
5. 脚本开始格式化 NVMe 分区并把 TF 卡中的系统写入 NVMe，等待进度完成（期间不要断电）。
6. 写入完成后会询问**是否把 bootloader 烧录到 SPI Flash**，选择 `<Yes>`，等待烧写完成。
7. 最后选择 `<Power off>` 关机。

## 步骤五：拔掉 TF 卡，从 NVMe 启动

1. 关机后**拔出 TF 卡**（TF 卡启动优先级高于其他介质，插着带系统的 TF 卡仍会从 TF 卡启动）。
2. 重新接通电源开机，系统会由 SPI Flash 中的 bootloader 引导，从 NVMe SSD 启动。
3. 进入系统后验证根分区确实在 NVMe 上：

```bash
findmnt /
# TARGET SOURCE         FSTYPE OPTIONS
# /      /dev/nvme0n1p1 ext4   ...

lsblk
```

看到根分区 `/` 的 `SOURCE` 为 `/dev/nvme0n1p1` 就说明已经从 NVMe 启动成功。

## 常见问题

| 现象 | 原因与处理 |
| --- | --- |
| `lsblk` 看不到 `nvme0n1` | SSD 没插紧、M.2 固定不到位或 SSD 不兼容。关机重新插装，换一块已确认兼容的 SSD（如樊想、广存）重试 |
| 写入完成后仍从 TF 卡启动 | TF 卡优先级更高，请拔掉 TF 卡再上电 |
| 拔掉 TF 卡后无法启动 | 确认第 6 步选择了把 bootloader 写入 SPI Flash；SSD 兼容性问题也可能导致无法引导，换 SSD 或用 `1.0.6+` 镜像重试 |
| 写入过程中系统崩溃/异常 | 若为 Debian Bullseye 桌面版，按步骤二先停掉 lightdm 并 `rmmod pvrsrvkm` 再执行 |
| 想改回从 TF 卡启动 | 把带系统的 TF 卡插回开发板再上电即可（TF 卡优先级更高）；需要时也可在系统内重新运行 `nand-sata-install` |
| NVMe 启动后想备份系统 | 仍可使用官方 `opi-bkimg` 脚本，见[系统备份与根分区扩容](/docs/products/orangepi-4-pro/guide/system-backup) |

## 下一步

- [烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme)
- [存储与启动介质](/docs/products/orangepi-4-pro/guide/storage)
- [系统备份与根分区扩容](/docs/products/orangepi-4-pro/guide/system-backup)
- [镜像烧录总览](/docs/products/orangepi-4-pro/guide/flashing)
