---
title: 镜像烧录
description: Kunpeng Pro openEuler 镜像在 TF、eMMC、NVMe SSD、SATA SSD 上的烧录方法。
slug: flashing
sidebar_position: 2
---

# 镜像烧录

Kunpeng Pro 官方支持 **openEuler** 系统镜像，镜像文件请从官网 Kunpeng Pro 资料下载页获取（不要混用 AIpro 的镜像）。

## 镜像命名与预装 Gowin IDE 的版本

如果计划搭配 **Orange Pi MSOC** FPGA 开发板使用，MSOC 手册要求 Kunpeng Pro 的 openEuler 镜像版本为 **`20241022-1438` 或更新版本**，例如：

```text
Kunpeng-Develop-openEuler-22.03-LTS-SP4-20241022-1438.img.xz
```

该版本 openEuler 系统中已预装高云 **Gowin IDE** 软件。

## 烧录到 TF 卡

在 Windows 上使用 **Win32Diskimager** 或 **balenaEtcher**，Ubuntu 上用 balenaEtcher 或 `dd`：

1. 准备 32GB+（推荐 64GB+）Class 10 品牌 TF 卡，插入读卡器接电脑。
2. 解压下载的镜像包（得到 `.img` 镜像文件），用 Win32Diskimager 选择镜像与盘符写入；或用 balenaEtcher 自动解压 `.xz` 后烧录。
3. 若 balenaEtcher 报权限错，右键选择“以管理员身份运行”。
4. 烧录完成后，将拨码开关设为 **TF 卡（右、右）**。

:::warning
烧录会清空整张 TF 卡，写入前请备份卡内资料并核对盘符。
:::

## 烧录到 eMMC 模块

手册方法借助 TF 卡系统完成：

1. 先把 openEuler 镜像写入 TF 卡并用 TF 卡启动开发板进入系统。
2. 安装匹配的 eMMC 模块到板载 eMMC 插座。
3. 在 TF 卡系统中识别 eMMC 块设备（如 `/dev/mmcblk0`，以 `lsblk` 实际输出为准）。
4. 把 openEuler 镜像上传到 TF 卡系统内，用系统内的 **balenaEtcher**（或手册指定方式）选择镜像并写入 eMMC 设备，输入当前系统密码确认。
5. 关机断电，将拨码改为 **eMMC（左、右）** 后重新上电。

## 烧录到 NVMe SSD / SATA SSD

官方手册 2.6、2.7 节分别介绍 NVMe SSD 和 SATA SSD 的烧录流程，同样可在 Linux 环境中用 balenaEtcher 写入目标 SSD（如 `.xz` 包可直接选择）。烧录后拨码设为 **SSD（右、左）**，断电重启。

> SATA SSD 与 NVMe SSD 共用拨码档位，板子通过 `M2_TYPE` 引脚自动识别硬盘类型。
