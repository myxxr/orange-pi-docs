---
title: 镜像烧录与 SPI Flash
description: RV 的 TF/NVMe 烧录，以及 SPI Flash U-Boot 更新的三种方法与恢复启动。
slug: flashing
sidebar_position: 2
---

# 镜像烧录与 SPI Flash

JH7110 芯片默认支持串口和 SPI Flash 启动。要让 RV 从 **TF 卡或 NVMe SSD** 启动，**SPI Flash 中必须存有可用的 U-Boot**。开发板出厂已预烧一份可用 U-Boot，通常无需升级；只有遇到以下情况才需要更新 SPI Flash：

- SPI Flash 中的 U-Boot 意外损坏导致无法启动；
- 官方新镜像必须配合新版 U-Boot 才能启动；
- 需要新版 U-Boot 修复的 Bug 或新增功能。

## 烧录到 TF 卡

Windows 可用 **balenaEtcher** 或 **Win32Diskimager**，Ubuntu 用 balenaEtcher 或 `dd`：

1. 下载 RV 对应 Linux（Debian）镜像并解压得到 `.img`。
2. 用 balenaEtcher 选择镜像与 TF 卡烧录并等待校验完成。
3. 插入开发板卡槽，接入电源后长按电源键开机。

## 烧录到 NVMe SSD

官方手册 2.5 节提供 `dd` 命令和 balenaEtcher 两种将系统写入 NVMe SSD 的方法（可先在 PC 上用 USB 硬盘盒烧录，或在 RV 系统内写入第二块盘）。确认 SPI Flash 引导正常后，可只插 SSD 启动。

## 在运行中的 Linux 内更新 SPI Flash（最简便）

前提：当前 U-Boot 还能正常启动系统并进入 Linux。

1. 从官方资料下载两个引导文件：`visionfive2_fw_payload.img` 和 `u-boot-spl.bin.normal.out`，上传到开发板（如 `/home/orangepi` 目录）。
2. 安装 `mtd-utils` 并查看 MTD 分区：

```bash title="安装工具并查看 SPI Flash 分区"
sudo apt install mtd-utils
cat /proc/mtd
```

手册中分区布局如下（`mtd0` 为 `spl`，`mtd1` 为 `uboot`）：

```text
dev: size   erasesize name
mtd0: 00040000 00001000 "spl"
mtd1: 00300000 00001000 "uboot"
mtd2: 00100000 00001000 "data"
```

3. 分别刷写 SPL 与 U-Boot：

```bash title="刷入 SPL 到 mtd0"
sudo flashcp -v u-boot-spl.bin.normal.out /dev/mtd0
```

```bash title="刷入 U-Boot payload 到 mtd1"
sudo flashcp -v visionfive2_fw_payload.img /dev/mtd1
```

执行后会看到 `Erasing blocks` → `Writing data` → `Verifying data` 的进度，全部 100% 后断电重启。

## 故障恢复：USB 烧录 SPI Flash

若 SPI Flash 已损坏导致系统完全无法启动，官方手册提供 **tftp 方式**和**串口方式**烧录 SPI Flash 的恢复流程（手册 2.6.3、2.6.4 节）：

- 需要用到板内的卧式**烧录 flash 按键 / Boot 按键**：手册串口恢复步骤中提到**按住 Boot 按键后长按电源键开机**进入烧录模式。
- 同时准备好 `u-boot-spl.bin.normal.out` 与 `visionfive2_fw_payload.img` 文件。

:::danger
`flashcp` 会直接擦写 SPI Flash，刷错文件或中途断电会导致无法引导。操作前请核对 `cat /proc/mtd` 中分区名与地址，并仅使用 RV 官方提供的两个文件。
:::
