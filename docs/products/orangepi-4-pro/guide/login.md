---
title: 首次登录与初始设置
description: Orange Pi 4 Pro 官方 Linux 镜像的默认账号、登录方式、修改密码与时区等初始设置。
slug: login
sidebar_position: 11
---

# 首次登录与初始设置

本文解决「第一次进入系统后怎么登录、先改什么」的问题。

## 默认账号

Orange Pi 官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

输入密码时终端不会显示字符,输入完成后直接回车即可。

:::warning
**首次登录后立即修改默认密码**:默认密码是公开的,设备接入网络后可能被扫描到。执行 `passwd` 修改当前用户密码,执行 `sudo passwd root` 修改 root 密码。
:::

## 三种登录方式

| 方式 | 做法 |
| --- | --- |
| HDMI 桌面 | 接显示器与 USB 键鼠,启动后直接在桌面打开终端 |
| SSH | 与开发板同一局域网时执行 `ssh orangepi@<开发板IP>` |
| 调试串口 | 3.3V USB 转 TTL 模块连接调试串口,见[调试串口](/docs/products/orangepi-4-pro/guide/serial-console) |

SSH 的 IP 获取方法见[网络配置](/docs/products/orangepi-4-pro/guide/network)。

## 首次设置

### 修改密码

```bash
passwd              # 修改当前用户(orangepi)密码
sudo passwd root    # 修改 root 密码
```

### 设置时区与时间同步

```bash title="设置时区为上海"
sudo timedatectl set-timezone Asia/Shanghai
sudo timedatectl set-ntp true
```

### 查看系统信息

```bash
cat /etc/os-release
uname -a
hostname
```

### 重启与关机

```bash
sudo reboot
sudo poweroff
```

### 设置或关闭自动登录

Linux 镜像默认**自动登录终端**，默认登录用户名为 `orangepi`。可以用脚本调整自动登录行为：

```bash
sudo auto_login_cli.sh root     # 设置为 root 用户自动登录终端
sudo auto_login_cli.sh -d       # 禁止自动登录终端
sudo auto_login_cli.sh orangepi # 再次设置为 orangepi 用户自动登录终端
```

桌面版系统启动后同样会自动登录进入桌面。设置桌面版自动登录用户的方法：

```bash
sudo desktop_login.sh root      # 设置为 root 自动登录桌面，执行后重启生效
sudo desktop_login.sh orangepi  # 改回 orangepi 用户自动登录桌面
```

:::note
默认账号密码是公开的。共享设备或接入公网的设备建议关闭自动登录，并先按上文修改默认密码。
:::

## 下一步

- [网络配置](/docs/products/orangepi-4-pro/guide/network)
- [系统更新与软件源](/docs/products/orangepi-4-pro/guide/os-update)
- [开机启动开发板](/docs/products/orangepi-4-pro/guide/boot)
