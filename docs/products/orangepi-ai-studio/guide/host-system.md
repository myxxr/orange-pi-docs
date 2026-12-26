---
title: 主机与系统要求
description: AI Studio 对主机 USB4/雷电4、PCIe 隧道及 Ubuntu 22.04.5 Linux 5.15 内核的要求。
slug: host-system
sidebar_position: 2
---

# 主机与系统要求

AI Studio 对主机电脑的接口与操作系统内核版本有明确门槛，不是所有带 Type-C 口的笔记本都能用。

## 接口要求（PCIe 隧道）

官方手册要求主机必须具备 **USB4 或雷电 4** 接口，且该接口支持 **PCIe 隧道和带宽**能力：

- **普通 USB-C（仅 USB3.x）**：不可用。USB3.x 协议栈中没有 PCIe 隧道功能。
- **雷电 3（Thunderbolt 3）**：官方手册**不推荐**使用，原因是雷电 3 接口电脑中的雷电控制器固件版本一般较低，可能无法识别 OPi AI Studio。
- **USB4 / 雷电 4**：可用，但仍建议查阅手册中的「测试过的电脑列表」确认兼容性（不同笔记本厂商对 USB4 PCIe 外设的支持完整度不同）。

## Linux 主机系统要求（Ubuntu 22.04.5）

官方手册推荐主机安装 **`ubuntu-22.04.5-desktop-amd64.iso`**，并确保使用 **Linux 5.15 内核**（手册指出 310P NPU 驱动包适配的最新 Ubuntu 系统为 Ubuntu 22.04，适配内核为 Linux-5.15）。

安装完 Ubuntu 22.04 后，先安装指定的 5.15 内核软件包：

```bash title="安装 Linux 5.15.0-126 内核与头文件"
sudo apt update
sudo apt install -y linux-image-5.15.0-126-generic linux-modules-extra-5.15.0-126-generic
sudo apt install -y linux-headers-5.15.0-126 linux-headers-5.15.0-126-generic
```

为防止系统自动升级到不兼容的更新内核导致驱动失效，手册建议修改 GRUB 默认启动项固定为 5.15 内核。编辑 `/etc/default/grub`：

```bash
sudo apt install -y vim
sudo vim /etc/default/grub
```

将 `GRUB_DEFAULT` 修改为指向 `Linux 5.15.0` 内核的子菜单项（手册示例写法）：

```ini
GRUB_DEFAULT="Advanced options for Ubuntu>Ubuntu, with Linux 5.15.0-126-generic"
```

保存后更新引导配置并重启，再用 `uname -r` 确认当前运行的是 `5.15.0-126-generic`（或手册当前指定的 5.15 版本）：

```bash
sudo update-grub
sudo reboot
```

重启后验证：

```bash
uname -r
```

## Windows 主机支持

Orange Pi AI Studio 的官方参数页与手册均包含 **Windows** 下的支持说明（手册中有在 Windows 终端管理员窗口执行 `npu-smi info` 验证驱动安装成功的步骤）。在 Windows 上使用也需要电脑具备兼容的 USB4/雷电 4 接口并安装对应 Windows 版 NPU 驱动，具体驱动包与安装步骤请以官网资料下载页为准。

## 官方预装的 Ubuntu 主机镜像（可选）

官方还提供「OrangePi 提供的 Ubuntu22.04 镜像」——这是一个装在**主机电脑 NVMe SSD** 里的 **x86-64 桌面系统**（镜像文件名形如 `opiaistudio_ubuntu22.04_desktop_x86-64_*.img.tar.gz`），里面已经预装好了昇腾开发环境与模型案例，省去手动配环境的步骤。烧录与使用方法见[驱动与固件安装](/docs/products/orangepi-ai-studio/guide/driver-setup)。
