---
title: 首次登录与初始设置
description: Orange Pi Zero 2W 默认账号密码、登录方式、修改密码与基础系统设置。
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

输入密码时终端不显示字符,输入完成后回车即可。

:::warning
**首次登录后立即修改默认密码**:`passwd` 修改当前用户密码,`sudo passwd root` 修改 root 密码。
:::

## 登录方式

| 方式 | 做法 |
| --- | --- |
| Mini HDMI 桌面 | 接显示器与 USB 键鼠(Type-C 转 USB 或 USB HUB) |
| SSH | 同局域网执行 `ssh orangepi@<开发板IP>` |
| 调试串口 | 3.3V USB 转 TTL 模块连接调试串口(115200) |

默认桌面/终端镜像可能自动登录 `orangepi`;可调整自动登录:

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

- [网络配置](/docs/products/zero-2w/guide/network)
- [调试串口](/docs/products/zero-2w/guide/serial-console)
- [系统更新与软件源](/docs/products/zero-2w/guide/os-update)
