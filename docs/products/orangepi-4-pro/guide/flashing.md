---
title: 镜像烧录
description: Orange Pi 4 Pro 的 TF 卡 / eMMC / NVMe 等启动介质与 Linux、Android 镜像烧录方式总览。
slug: flashing
sidebar_position: 10
---

# Orange Pi 4 Pro 镜像烧录

本页是各烧录方式的总览,按介质与系统列出该看哪篇文档。具体界面步骤请进入对应页面或官方用户手册。

## 支持的介质与系统

| 介质 | 说明 |
| --- | --- |
| TF 卡(uSD) | 最高支持 128GB；最常用的启动与调试介质（**启动优先级高于 eMMC**） |
| eMMC 模块 | 可选 16/32/64/128GB，需安装到板载 eMMC 扩展接口 |
| M.2 M-KEY NVMe SSD | PCIe 3.0 x1，配合 SPI Flash 存放引导程序（见 [Linux 烧写到 eMMC / NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme)） |
| SPI Flash | 板载 128Mb(默认)或 256Mb 可选，存放引导固件，不要随意擦写 |

支持的镜像:Ubuntu、Debian、Android 13 等,以官网下载页提供为准。官方 Linux 镜像文件名中的型号为 `Orangepi4pro`。

## 烧录工具

| 系统 / 镜像 | 工具 |
| --- | --- |
| Linux 镜像(Windows) | balenaEtcher、Win32Diskimager |
| Linux 镜像(Ubuntu) | balenaEtcher(或按手册步骤使用命令行工具) |
| Android 镜像 | PhoenixCard **4.2.8**(仅 Windows,需 Visual C++ 2008 x86 运行库) |

:::warning
**工具不能混用**:Linux 镜像使用 balenaEtcher / Win32Diskimager;Android 镜像只能使用 PhoenixCard 4.2.8 在 Windows 下烧录,不要用 balenaEtcher 或 Win32Diskimager 烧 Android。任何烧录都会清空目标介质,操作前确认盘符。
:::

## Linux 镜像 → TF 卡

- Windows 详细步骤:[Windows 下烧录 Linux 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-linux-windows)
- Ubuntu 详细步骤:[Ubuntu 下烧录 Linux 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-linux-ubuntu)
- TF 卡要求:8GB 及以上、Class 10 及以上,建议品牌卡。
- 官方镜像压缩包通常附带 `.sha` 校验文件,解压后建议先校验再烧录。

## Android 镜像 → TF 卡

使用 PhoenixCard 4.2.8 在 Windows 上烧录,「制作卡的种类」选择**启动卡**,详见[烧写 Android 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-android-tf)。

## Android 镜像 → eMMC

先安装 eMMC 模块,再用 PhoenixCard 以**量产卡**方式写入 TF 卡,插卡上电后由开发板自动把固件写入 eMMC,详见[烧写 Android 镜像到 eMMC](/docs/products/orangepi-4-pro/guide/flash-android-emmc)。

:::danger
eMMC 烧录过程中不要断电、不要拔 TF 卡,否则 eMMC 中的固件会不完整,可能导致无法再启动。
:::

## Linux 镜像 → eMMC / NVMe

Orange Pi 4 Pro 支持把 Linux 系统写入板载 eMMC，或写入 NVMe SSD 并让 SPI Flash 存放引导程序。这两种方式都需要**先用 TF 卡启动 Linux，再在系统内运行 `nand-sata-install`**：

- 烧写到 eMMC：`sudo nand-sata-install` → `2 Boot from eMMC - system on eMMC`
- 烧写到 SPI Flash + NVMe：先 `sudo parted --script /dev/nvme0n1 mklabel gpt mkpart primary ext4 65536s 100%`，再 `sudo nand-sata-install` → `4 Boot from SPI - system on SATA, USB or NVMe`

完整步骤、文件系统选择、NVMe 兼容性与注意事项见[烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme)；只关心从 NVMe 启动的完整流程可直接看[从 NVMe 硬盘启动系统](/docs/products/orangepi-4-pro/guide/boot-from-nvme)。

:::info
**启动优先级**：TF 卡优先级高于 eMMC。写入完成后需要拔出 TF 卡再上电，才会从 eMMC / NVMe 启动。
:::

## 烧录后

烧录完成并确认校验通过后，前往[启动开发板](/docs/products/orangepi-4-pro/guide/boot)或直接看[快速上手](/docs/products/orangepi-4-pro/guide/quick-start)。系统装好并配置完成后，可以用[系统备份与根分区扩容](/docs/products/orangepi-4-pro/guide/system-backup)里的 `opi-bkimg` 脚本备份整张系统镜像。
