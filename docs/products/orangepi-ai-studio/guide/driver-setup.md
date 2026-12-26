---
title: 驱动与固件安装
description: AI Studio 的 310P NPU 驱动、固件、Ascend-mindx-toolbox 安装及官方预装镜像烧录说明。
slug: driver-setup
sidebar_position: 3
---

# 驱动与固件安装

AI Studio 接入电脑后，电脑端需要安装 310P NPU 驱动包与固件，才能通过 `npu-smi` 工具管理它。以下流程依据官方手册整理（安装包具体文件名请以官网最新下载包为准）。

## 驱动安装顺序

官方手册给出的安装顺序依次为：
1. **安装 310P NPU 驱动包**（NPU driver package）。
2. **安装 310P Firmware 固件**。
3. **安装 Ascend-mindx-toolbox 包**（昇腾推理工具箱，提供推理相关工具与运行库）。
4. 安装完成后重启或重新插拔设备使固件生效，然后执行：

```bash
npu-smi info
```

## 软件下载入口

到 Orange Pi 官网进入 Orange Pi AI Studio 资料下载页面（手册给出的入口：`http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-AI-Studio.html`），在「官方工具」或驱动目录下下载对应版本的 NPU 驱动包、固件包与 Ascend-mindx-toolbox。

安装 `.run` 包的一般方式（具体参数以驱动包安装文档为准）：

```bash title="赋予可执行权限并运行安装脚本"
chmod +x 驱动包文件名.run
sudo ./驱动包文件名.run
```

## 官方预装 Ubuntu 22.04 镜像烧录（装到主机 SSD）

如果你的主机电脑还没有 Ubuntu 系统，官方提供了「预装好 AI 环境的 Ubuntu22.04 测试镜像」。注意：**这块 SSD 是插在主机电脑里当系统盘用的**，不是插进 AI Studio 里面。

### 下载与 MD5 校验

1. 在官网资料下载页 → 「官方工具」→ 「OrangePi 提供的 Ubuntu22.04 镜像」目录下载最新的系统镜像分卷与 `md5sum.txt` 校验文件。
2. Windows 可用官方提供的 `WinMD5.exe` 分别校验每个分卷；Linux 电脑直接执行：

```bash
md5sum -c md5sum.txt
```

看到分卷后面显示 `OK` 才说明下载完整，若不一致请删除该分卷重新下载。

### 合并并解压分卷（.img.tar.gzaa / ab 分卷）

官方镜像体积较大，常被拆成 `xxx.img.tar.gzaa`、`xxx.img.tar.gzab` 等多个分卷。

**Linux 下合并解压**：

```bash title="合并分卷并解压为 .img"
cat 镜像文件名.img.tar.gza* > 镜像文件名.img.tar.gz
tar zxf 镜像文件名.img.tar.gz
```

**Windows 下合并解压**：安装 7zip，选中所有分卷文件，右键 → 7-Zip → 解压到当前位置，得到 `.img` 镜像文件。

### 写入 NVMe SSD

使用 **balenaEtcher**（Windows / Ubuntu）或 `dd` 命令将该 `.img` 镜像写入准备给电脑使用的 NVMe SSD（可通过移动硬盘盒在 PC 上写入，再装入电脑 M.2 槽）。启动电脑后系统默认账号为：

| 用户名 | 密码 |
| --- | --- |
| `root` | `orangepi` |
| `orangepi` | `orangepi` |

该预装系统已开启 SSH 并允许 `root` 登录，首次登录后请尽快修改密码。
