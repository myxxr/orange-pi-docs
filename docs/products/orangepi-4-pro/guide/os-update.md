---
title: 系统更新与软件源
description: Orange Pi 4 Pro 的 Ubuntu / Debian 系统更新、软件源替换与版本升级注意事项。
slug: os-update
sidebar_position: 18
---

# Orange Pi 4 Pro 系统更新与软件源

Orange Pi 4 Pro 支持 Ubuntu、Debian、Android 13 等系统。本页针对 Linux 镜像说明更新与换源。

## 更新已安装软件

```bash title="更新软件源索引"
sudo apt update
```

```bash title="升级已安装的软件包"
sudo apt upgrade -y
```

升级到内核或其他关键组件后,建议重启:

```bash
sudo reboot
```

## 替换为国内镜像源(可选)

先确认系统版本:

```bash
cat /etc/os-release
```

备份原配置文件,再按发行版替换源地址:

```bash title="备份软件源"
sudo cp /etc/apt/sources.list /etc/apt/sources.list.bak
```

- **Ubuntu(arm64)**:镜像源地址通常包含 `ports.ubuntu.com/ubuntu-ports`,可替换为国内镜像站的 `ubuntu-ports` 路径。
- **Debian**:源地址通常包含 `deb.debian.org/debian`(或 `security.debian.org`),替换为国内镜像站的 `debian` 路径,并确保版本代号与 `/etc/os-release` 中的 `VERSION_CODENAME` 一致。

替换后执行:

```bash
sudo apt update
```

:::warning
**源必须与系统版本匹配**:往 `sources.list` 写入错误的发行版代号会导致 `apt update` 失败。若更新出错,可先用备份文件还原再重试。
:::

## 不要随意跨版本升级

不要直接对官方镜像执行跨大版本升级(例如 Debian 11 → 12)。跨版本升级可能替换官方适配的内核、驱动与配置,导致无法启动或功能异常;请等待官方发布对应版本的新镜像。

## 常用检查命令

```bash
df -h                 # 查看剩余磁盘空间
free -h               # 查看内存使用
uname -a              # 查看内核版本
dpkg -l | grep <关键词> # 查看已安装软件包
```

## Android 系统

Orange Pi 4 Pro 的 Android 13 镜像由官方发布更新,更新方式以获得的新镜像重新烧录为准,详见[镜像烧录](/docs/products/orangepi-4-pro/guide/flashing)。

## 下一步

- [首次登录与初始设置](/docs/products/orangepi-4-pro/guide/login)
- [常用命令速查](/docs/reference/commands)
- [资源下载](/docs/reference/downloads)
