---
title: 镜像烧录
description: RV2 支持的全部烧录方式：TF、eMMC、SPI Flash+NVMe、SPI Flash+USB 与 OpenHarmony。
slug: flashing
sidebar_position: 2
---

# 镜像烧录

RV2 的存储介质组合较灵活，官方手册提供 **6 种**镜像烧录章节，覆盖 Linux（Ubuntu 24.04）与 OpenHarmony 5.0。

## 烧录方式一览

| 目标介质 | 说明与工具 |
| --- | --- |
| TF 卡（Linux / OpenHarmony） | balenaEtcher（Windows / Ubuntu）；OpenHarmony 建议 16GB+ Class 10 TF 卡 |
| eMMC 模块（Linux） | 先用 TF 卡启动进入 Linux，执行 `sudo nand-sata-install` 脚本烧录 |
| SPI Flash + NVMe SSD | 引导写入 SPI Flash，系统写入 M.2 NVMe SSD（官方手册 2.6 节方法） |
| SPI Flash + USB 存储 | 引导写入 SPI Flash，系统从 USB 存储设备启动（手册 2.7 节） |
| OpenHarmony → eMMC | Windows 下使用专用 `OPIRV2 烧录工具.exe`（fastboot 方式） |

## TF 卡烧录 Linux（balenaEtcher）

1. 下载并解压 RV2 镜像，得到 `.img` 文件。
2. 打开 balenaEtcher → Flash from file 选择镜像 → Select target 选择 TF 卡 → Flash!。
3. 烧录完成后插入开发板 TF 卡槽并上电。

## TF 卡烧录 Linux（Ubuntu PC `dd`）

先 `lsblk` 确认 TF 卡设备名（如 `/dev/sdX`），再执行：

```bash title="Linux 下 dd 写入 TF 卡"
sudo dd if=系统镜像.img of=/dev/sdX bs=4M status=progress conv=fsync
```

:::warning
`dd` 写入错误的磁盘会清除整盘数据，请务必核对 `/dev/sdX` 盘符。
:::

## 烧录 Linux 到 eMMC（nand-sata-install）

1. 安装匹配的 eMMC 模块（16/32/64/128GB）。
2. 先用 TF 卡启动开发板进入 Linux 系统。
3. 在终端执行：

```bash title="运行系统烧录脚本"
sudo nand-sata-install
```

4. 在菜单中选择 **`2 Boot from eMMC - system on eMMC`**，按提示完成写入。
5. 断电并**拔出 TF 卡**（TF 卡优先级更高），重新上电即可从 eMMC 启动。

## OpenHarmony 烧录到 eMMC（OPIRV2 专用工具）

1. 在 Windows 上下载并解压 OpenHarmony 镜像包与官方 `OPIRV2 烧录工具.exe`。
2. 用 USB 线连接开发板与电脑，让开发板进入烧录模式。
3. **以管理员身份运行** `OPIRV2 烧录工具.exe`：
   - 点击**扫描设备**——应出现 `dfu-device fastboot`（若没有，检查 USB 连接及开发板是否已进入烧录模式）。
   - 点击**选择文件**，选择下载好的 `.zip` 镜像压缩包（无需解压成单个 img）。
   - 点击**开始烧录**。
4. 烧录完成后，重新拔插电源启动进入 OpenHarmony 系统。
