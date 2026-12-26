---
title: 首次登录与初始设置
description: Orange Pi 5 Plus 默认账号密码、登录方式、修改密码与基础系统设置。
slug: login
sidebar_position: 6
---

# 首次登录与初始设置

## 默认账号

Orange Pi 官方 Linux 镜像默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

输入密码时屏幕不显示字符,输入后直接回车即可。

:::warning
**首次登录后立即修改默认密码**:执行 `passwd` 修改当前用户密码,执行 `sudo passwd root` 修改 root 密码。
:::

## 登录方式

| 方式 | 做法 |
| --- | --- |
| HDMI 桌面 | 接显示器与 USB 键鼠,直接打开终端 |
| SSH | 同局域网执行 `ssh orangepi@<开发板IP>` |
| 调试串口 | 3.3V USB 转 TTL 模块连接调试串口 |

默认桌面镜像会自动登录 `orangepi` 桌面;命令行镜像默认以 `orangepi` 自动登录终端。可调整自动登录:

```bash title="自动登录相关命令"
sudo auto_login_cli.sh -d        # 禁止自动登录
sudo auto_login_cli.sh root      # 设置 root 自动登录
sudo auto_login_cli.sh orangepi  # 恢复 orangepi 自动登录
```

## 初始设置

```bash
passwd                                # 修改当前用户密码
sudo passwd root                      # 修改 root 密码
sudo timedatectl set-timezone Asia/Shanghai
sudo timedatectl set-ntp true
cat /etc/os-release
uname -a
```

重启与关机:

```bash
sudo reboot
sudo poweroff
```

## 下一步

- [网络配置](/docs/products/orangepi-5-plus/guide/network)
- [调试串口](/docs/products/orangepi-5-plus/guide/serial-console)
- [系统更新与软件源](/docs/products/orangepi-5-plus/guide/os-update)
