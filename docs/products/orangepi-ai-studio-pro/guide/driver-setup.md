---
title: 驱动与固件安装
description: AI Studio Pro 的 310P 驱动、固件与 Ascend-mindx-toolbox 安装步骤。
slug: driver-setup
sidebar_position: 3
---

# 驱动与固件安装

双芯 AI Studio Pro 的驱动体系与单芯版同属昇腾 310P 软件栈，主机端需要依次安装驱动、固件与工具箱。本页依据官方《OrangePi AI Studio Pro 用户手册》整理。

## 安装三大组件

1. **310P NPU 驱动包**：让主机操作系统认识并通过 USB4 PCIe 通道管理设备。
2. **310P Firmware 固件包**：升级板卡上 2×32MB SPI Flash 内对应的运行固件（升级时确保 240W 电源稳定，切勿中途断电！）。
3. **Ascend-mindx-toolbox 包**：昇腾 MindX 工具箱，配合后续推理与模型工具使用。

从官网 Orange Pi AI Studio Pro 资料下载页获取上述 `.run` 安装包后，按官方手册顺序执行安装（示例通用命令）：

```bash title="安装 .run 包(具体包名按官网下载文件替换)"
chmod +x package_name.run
sudo ./package_name.run
```

安装全部完成后重启电脑（或按手册要求重插 USB4 线并给设备重新上电），执行：

```bash
npu-smi info
```

若驱动安装成功，命令会列出 NPU 设备的状态、温度、功耗与算力信息。

## 双芯设备的 NPU ID

双芯卡含有 **2 颗 Ascend 310P**，系统中每颗芯会有自己的设备编号。查询编号列表：

```bash
npu-smi info -l | grep NPU
```

查询每颗芯片的温度、功率时要分别传入对应的 `-i <NPU ID>` 参数。

## 官方预装 Ubuntu 22.04 环境镜像（主机 SSD 用）

手册提供了「OrangePi 提供的 Ubuntu22.04 镜像」下载方式（镜像文件名示例为 `opiaistudiopro_ubuntu22.04_desktop_x86-64_*.img.tar.gz` 及分卷）：

- 该镜像是 **x86-64** 桌面系统，烧录在**主机电脑的 NVMe SSD** 中，预装好了 CANN 工具链、推理环境与模型样例。
- 下载分卷后先用 MD5 校验（`md5sum -c md5sum.txt` 或 WinMD5），确认无损坏后用 7zip 解压合并或在 Linux 下 `cat 分卷前缀* > all.tar.gz && tar zxf all.tar.gz` 合成 `.img`。
- 用 balenaEtcher 或 `dd` 烧录到主机的 NVMe SSD，启动主机即可。该预装系统默认账号为 `root / orangepi` 或 `orangepi / orangepi`，登录后请修改密码。
