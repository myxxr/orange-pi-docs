---
title: 主机与系统要求
description: AI Studio Pro 对 USB4/雷电4 主机、Ubuntu 22.04.5 Linux 5.15 内核及 Windows 状态说明。
slug: host-system
sidebar_position: 2
---

# 主机与系统要求

AI Studio Pro 主机端的连接与系统门槛与单芯版基本一致：必须走 USB4/雷电 4 的 PCIe 隧道，且 Linux 驱动对应特定内核版本。

## 电脑接口要求

- 必须使用 **USB4 或雷电 4** 接口，且接口需支持 **PCIe 隧道**功能。
- **普通 USB-C（USB 3.x）接口不能使用**：它没有 PCIe 隧道。
- **不推荐使用雷电 3 接口**：手册指出雷电 3 控制器固件版本普遍偏低，可能无法识别设备。
- 注意「有 USB4 口 ≠ 一定能识别」：部分笔记本 BIOS 默认关闭了外部 PCIe 设备枚举或存在兼容问题，遇到不识别请进入 BIOS 开启 Thunderbolt / USB4 PCIe Tunneling 相关选项。

## Ubuntu 22.04.5 与 Linux 5.15 内核

参数页标明系统支持为 **Ubuntu 22.04.5、内核 Linux 5.15**。按手册建议安装指定 5.15 内核包并固定启动项：

```bash title="安装指定 5.15 内核包"
sudo apt update
sudo apt install -y linux-image-5.15.0-126-generic linux-modules-extra-5.15.0-126-generic
sudo apt install -y linux-headers-5.15.0-126 linux-headers-5.15.0-126-generic
```

编辑 GRUB 配置（手册示例）：

```bash
sudo vim /etc/default/grub
```

```ini
GRUB_DEFAULT="Advanced options for Ubuntu>Ubuntu, with Linux 5.15.0-126-generic"
```

应用并重启确认内核：

```bash
sudo update-grub
sudo reboot
uname -r
```

## Windows 支持状态说明

- 在 AI Studio Pro 的官方参数页「支持的操作系统」一栏中，原文为：**「Ubuntu 22.04.5、内核 linux 5.15，即将支持 Windows」**。
- 这一点与单芯 Orange Pi AI Studio 不同（单芯版手册已包含 Windows 驱动安装与 `npu-smi` 验证章节）。
- 因此在购买或部署前，请先在官网 AI Studio Pro 资料下载页确认 Windows 驱动是否已经正式发布，避免到手后因系统不支持而无法使用。

## 官方预装 Ubuntu 镜像与电脑性能要求

官方手册「准备需要的配件」「电脑性能要求」「测试过的电脑列表」几节还给出了主机 CPU/内存建议与测试机型清单。如果双芯同时跑满推理，数据需要通过 USB4 PCIe 隧道频繁回传主机，主机性能太弱或内存太小会成为推理吞吐的瓶颈，建议参考手册中的电脑性能要求选配主机。
