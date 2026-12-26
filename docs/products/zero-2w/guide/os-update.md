---
title: 系统更新与软件源
description: Orange Pi Zero 2W 的 Debian / Ubuntu 系统更新、软件源替换与版本升级注意事项。
slug: os-update
sidebar_position: 13
---

# Orange Pi Zero 2W 系统更新与软件源

Orange Pi Zero 2W 支持 Debian 11/12、Ubuntu 20.04/22.04、Android 12 TV、Orange Pi OS(Arch)等系统。本页针对 Linux 镜像说明更新与换源。

## 更新已安装软件

```bash title="更新软件源索引"
sudo apt update
```

```bash title="升级已安装的软件包"
sudo apt upgrade -y
```

升级内核等关键组件后建议重启:

```bash
sudo reboot
```

## 替换为国内镜像源(可选)

先确认系统版本:

```bash
cat /etc/os-release
```

备份原配置:

```bash title="备份软件源"
sudo cp /etc/apt/sources.list /etc/apt/sources.list.bak
```

- **Ubuntu(arm64)**:源地址通常包含 `ports.ubuntu.com/ubuntu-ports`,可替换为国内镜像站的 `ubuntu-ports` 路径。
- **Debian**:源地址通常包含 `deb.debian.org/debian`,替换为国内镜像站的 `debian` 路径,并确保版本代号与 `VERSION_CODENAME` 一致。

替换后执行 `sudo apt update` 验证。

:::warning
**源必须与系统版本匹配**:写入错误的发行版代号会导致 `apt update` 失败。若更新出错,可先用备份文件还原重试。
:::

## 不要随意跨版本升级

Zero 2W 的内存与 TF 卡空间有限,不要对官方镜像直接执行跨大版本升级,可能替换官方适配的内核与配置导致无法启动。请等待官方发布新镜像。

## Android 12 TV

通过官方新镜像重新烧录(Windows 下 PhoenixCard 4.2.8),详见[镜像烧录](/docs/products/zero-2w/guide/flashing)。

## 下一步

- [首次登录与初始设置](/docs/products/zero-2w/guide/login)
- [常用命令速查](/docs/reference/commands)
- [资源下载](/docs/reference/downloads)
