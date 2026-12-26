---
title: 网络配置
description: Orange Pi 5 Plus 的 2.5G 双网口、Wi-Fi 模块、静态 IP 与 SSH 配置。
slug: network
sidebar_position: 8
---

# Orange Pi 5 Plus 网络配置

Orange Pi 5 Plus 板载 **2 个 PCIe 2.5G 以太网口**(RTL8125BG)。板卡本身没有板载 Wi-Fi/蓝牙,需要安装 M.2 E-KEY 无线模块或使用 USB 无线网卡。

## 有线网络(2.5G 双网口)

插入网线后默认通过 DHCP 自动获取 IP,查看地址:

```bash
ip a
```

也可以用 `nmcli device status` 查看网卡状态。两个网口的具体标识以系统显示的名称为准。

## Wi-Fi

安装好 M.2 E-KEY(2230)Wi-Fi 6/BT 模块后:

```bash
sudo nmcli dev wifi
```

```bash title="连接 Wi-Fi"
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

`wifi_name` 换成 SSID,`wifi_passwd` 换成密码。连接后查看地址并测试:

```bash
ip addr show wlan0
ping www.orangepi.org -I wlan0
```

无线设备节点名不一定都是 `wlan0`,以实际显示为准。

## 静态 IP

官方手册明确要求:**不要通过修改 `/etc/network/interfaces` 的方式设置静态 IP**。推荐使用 `nmtui`:

```bash
sudo nmtui
```

选择 `Edit a connection` → 选择要配置的连接(如 `Wired connection 1`)→ `Edit` → 将 IPv4 改为 `Manual` → 填写地址、网关、DNS → 保存并重新激活连接。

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

连接名称以 `nmcli connection show` 的输出为准。

## SSH 远程登录

开发板与电脑在同一局域网时:

```bash
ssh orangepi@<开发板IP>
```

默认用户名 `orangepi`(或 `root`),默认密码 `orangepi`。首次登录后请修改密码。

## 后续设置

- 首次启动与登录:[快速上手](/docs/products/orangepi-5-plus/guide/quick-start)
- 网络问题排查:[常见问题 FAQ](/docs/reference/faq)
