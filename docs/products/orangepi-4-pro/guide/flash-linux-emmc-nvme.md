---
title: 烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe
description: 借助 TF 卡启动的 Linux 系统，用 nand-sata-install 把系统写入板载 eMMC 或 SPI Flash + NVMe SSD 的完整步骤与注意事项。
slug: flash-linux-emmc-nvme
sidebar_position: 21
---

# 烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe

把 Linux 系统写进板载 eMMC，或者写进 NVMe SSD 并让 SPI Flash 存放引导程序，都不能像写 TF 卡那样直接用电脑烧录，而是**先烧好一张 TF 卡并从 TF 卡启动系统，再在系统内运行 `nand-sata-install` 脚本**，由开发板自己完成写入。

本文步骤整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.36 节与第 3.37 节。

:::info
**启动优先级**：Orange Pi 4 Pro 既可以插 TF 卡启动，也可以从 eMMC 启动，**TF 卡优先级高于 eMMC**。也就是说，只要插着带有系统的 TF 卡，默认就会从 TF 卡启动；写入 eMMC 完成后要拔掉 TF 卡再上电，才能从 eMMC 启动。
:::

## 开始前准备

1. 按[烧写 Linux 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-linux-windows)把 Linux 镜像烧到 TF 卡，插入开发板并从 TF 卡启动进入 Linux 系统。
2. 如果准备写到 eMMC，先断电安装好与开发板匹配的 eMMC 模块（16GB / 32GB / 64GB / 128GB 可选）。
3. 如果准备写到 NVMe SSD，把 NVMe SSD 插入板载 M.2 M-KEY 插槽并固定好（插槽规格为 **PCIe 3.0 x1**）。

:::warning
以下操作会**格式化并清空** eMMC 或 NVMe SSD 上的全部数据。操作前请确认目标介质里没有需要保留的数据，写入过程中**不要断电、不要拔卡**。
:::

:::note
**Debian Bullseye 桌面版先卸载 GPU 驱动**：官方手册建议在 Debian Bullseye 系统上执行烧写前先卸载 GPU 驱动，否则安装过程中可能出现系统崩溃或异常：

```bash
sudo service lightdm stop
sudo rmmod pvrsrvkm
```

其他系统（Ubuntu Jammy、Debian Bookworm）不需要这一步。
:::

## 方法一：烧写 Linux 镜像到 eMMC

1. 用 TF 卡启动进入 Linux 系统后，在终端执行：

```bash
sudo nand-sata-install
```

2. 在菜单中选择 **`2 Boot from eMMC - system on eMMC`**，回车。
3. 脚本弹出警告提示将擦除 eMMC 上的所有数据，选择 `<Yes>` 继续。
4. 然后提示选择文件系统类型，支持 **ext2 / ext3 / ext4 / f2fs / btrfs** 五种，按需选择（一般选 ext4）。
5. 脚本会开始格式化 eMMC，并把当前 TF 卡中的系统写入 eMMC，耐心等待完成。
6. 完成后会提示后续操作，选择 `<Power off>` 直接关机。
7. **拔出 TF 卡**，再重新上电，系统就会从 eMMC 启动。

## 方法二：烧写 Linux 镜像到 SPI Flash + NVMe SSD

:::warning
**NVMe 兼容性提醒**：官方手册说明 SPI Flash + NVMe 启动目前仅在**樊想、广存**的 SSD 上完成测试并确认可用，其他品牌（如金士顿等）的 SSD 可能存在兼容性问题导致无法正常启动。镜像 `1.0.6` 的更新记录中也提到「解决部分金士顿 NVMe SSD 启动失败问题」，建议优先使用已确认兼容的 SSD，并尽量使用 `1.0.6` 及之后的镜像。
:::

1. 用 TF 卡启动进入 Linux 系统后，先给 NVMe SSD 创建一个分区：

```bash
sudo parted --script /dev/nvme0n1 mklabel gpt mkpart primary ext4 65536s 100%
```

2. 运行安装脚本：

```bash
sudo nand-sata-install
```

3. 选择 **`4 Boot from SPI - system on SATA, USB or NVMe`**，回车。
4. 回车确认后，在警告提示处选择 `<Yes>`。
5. 选择文件系统类型（ext2 / ext3 / ext4 / f2fs / btrfs）。
6. 脚本会格式化 NVMe SSD 并把系统写入其中；写入完成后会询问是否把 bootloader 烧录到 SPI Flash，选择 `<Yes>`。
7. 烧录完成后选择 `<Power off>` 关机。按启动优先级，需要拔出 TF 卡再重新上电，系统就会从 **SPI Flash 引导 + NVMe 系统**启动。

> SPI Flash 在开发板上的位置见官方手册第 3.37 节配图。开始烧录前不需要对 SPI Flash 做其他设置，第 6 步会自动写入 bootloader。

## 与 Android 烧录的区别

- **Linux**：用本文的 `nand-sata-install`，由开发板从 TF 卡系统内写入 eMMC / NVMe。
- **Android**：不能用 `nand-sata-install`，只能在 Windows 下用 PhoenixCard 4.2.8 做「量产卡」，由开发板自动把固件写入 eMMC，详见[烧写 Android 镜像到 eMMC](/docs/products/orangepi-4-pro/guide/flash-android-emmc)。

## 常见问题

| 现象 | 处理方式 |
| --- | --- |
| 写入 eMMC 后重启还是进 TF 卡里的系统 | 这是正常的启动优先级，拔出 TF 卡后再上电 |
| `nand-sata-install` 提示找不到 eMMC | 确认 eMMC 模块已断电安装到位；用 `lsblk` 查看系统是否识别到 `mmcblk1` 一类设备 |
| 列表里没有 NVMe 设备 | 关机重新插紧 M.2 SSD；用 `lsblk` 确认是否识别到 `nvme0n1` |
| 写 NVMe 后无法启动 | 确认最后一步选择了把 bootloader 写入 SPI Flash；更换兼容性更好的 SSD 重试 |
| 脚本运行中崩溃或异常（Debian Bullseye） | 按上文先停掉 lightdm 并 `rmmod pvrsrvkm` 后重试 |

## 下一步

- [存储与启动介质](/docs/products/orangepi-4-pro/guide/storage)
- [系统备份与根分区扩容](/docs/products/orangepi-4-pro/guide/system-backup)（写入前可先用 `opi-bkimg` 备份当前系统）
- [镜像烧录总览](/docs/products/orangepi-4-pro/guide/flashing)
