---
title: 网络配置
description: Orange Pi Zero 2W 的板载 Wi-Fi、24Pin 扩展 100M 以太网、静态 IP 与 SSH 配置。
slug: network
sidebar_position: 8
---

# Orange Pi Zero 2W 网络配置

Orange Pi Zero 2W 板载 **Wi-Fi 5(2.4G/5G 双频)+ 蓝牙 5.0**,**没有板载 RJ45 网口**;需要有线网络时通过 24Pin 扩展板扩展 100M 以太网。

## Wi-Fi

```bash title="扫描 Wi-Fi"
sudo nmcli dev wifi
```

```bash title="连接指定 Wi-Fi"
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

```bash title="查看地址并测试"
ip addr show wlan0
ping www.orangepi.org -I wlan0
```

无线设备节点名不一定为 `wlan0`,以实际输出为准。更多见[无线与蓝牙](/docs/products/zero-2w/guide/wireless)。

## 有线网络(24Pin 扩展板)

安装 24Pin 扩展板并插入网线后,系统会出现以太网接口(100M),默认通过 DHCP 获取 IP:

```bash
ip a
```

## 静态 IP

建议使用 `nmtui` 设置静态 IP,不要直接修改 `/etc/network/interfaces`:

```bash
sudo nmtui
```

选择 `Edit a connection` → 选择要配置的连接 → `Edit` → 将 IPv4 改为 `Manual` → 填写地址、网关、DNS → 保存并重新激活。

也可以用 `nmcli`:

```bash
nmcli connection show
sudo nmcli connection modify "Wired connection 1" \
  ipv4.method manual \
  ipv4.addresses 192.168.1.50/24 \
  ipv4.gateway 192.168.1.1 \
  ipv4.dns 223.5.5.5
sudo nmcli connection up "Wired connection 1"
```

连接名称以 `nmcli connection show` 输出为准。

## SSH 远程登录

```bash
ssh orangepi@<开发板IP>
```

默认用户名 `orangepi`(或 `root`),默认密码 `orangepi`。首次登录后请修改密码。
