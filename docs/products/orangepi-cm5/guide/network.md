---
title: 网络配置
description: Orange Pi CM5 Base 的双 2.5G + 千兆网口、Wi-Fi 扩展、静态 IP 与 SSH 配置。
slug: network
sidebar_position: 4
---

# Orange Pi CM5 网络配置

Orange Pi CM5 Base 底板板载 **1 个千兆网口(YT8531C-CA)与 2 个 2.5G 网口(RTL8125B)**。底板本身不带板载 Wi-Fi;CM5 核心板支持 SDIO 3.0 扩展 Wi-Fi 5 + BT 5.0(BLE),需搭配支持无线模块的底板(如官方 CM5 平板底板)。

## 有线网络

插入网线后默认通过 DHCP 自动获取 IP:

```bash
ip a
```

测试连通性:

```bash
ping -c 4 223.5.5.5
```

三个网口分别对应千兆与两个 2.5G 网口,可按需要将其中一个配置为 WAN、其余为 LAN。

## Wi-Fi(需支持无线的底板)

若使用带 Wi-Fi 模块的 CM5 平板底板或自行通过 SDIO 扩展:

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

无线设备节点名不一定为 `wlan0`,以实际输出为准。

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

## 下一步

- [快速上手](/docs/products/orangepi-cm5/guide/quick-start)
- [调试串口](/docs/products/orangepi-cm5/guide/serial-console)
- [常见问题 FAQ](/docs/reference/faq)
