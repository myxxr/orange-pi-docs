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

:::note
**关于自动登录**:部分桌面/命令行镜像默认以 `orangepi` 自动登录。若需要改为密码登录或调整自动登录行为,以所用镜像的说明与官方手册为准;共享设备建议关闭自动登录并先修改默认密码。
:::

## 下一步

- [网络配置](/docs/products/orangepi-4-pro/guide/network)
- [系统更新与软件源](/docs/products/orangepi-4-pro/guide/os-update)
- [开机启动开发板](/docs/products/orangepi-4-pro/guide/boot)
