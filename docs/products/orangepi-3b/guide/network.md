---
title: 网络配置
description: Orange Pi 3B 的千兆以太网、板载 Wi-Fi、静态 IP 与 SSH 配置。
slug: network
sidebar_position: 8
---

# Orange Pi 3B 网络配置

Orange Pi 3B 板载千兆以太网口,并自带 **Wi-Fi 5 + 蓝牙 5.0**(BLE)。

## 有线网络

插入网线后默认通过 DHCP 自动获取 IP:

```bash
ip a
```

测试连通性:

```bash
ping www.orangepi.org
```

## Wi-Fi

```bash
sudo nmcli dev wifi
```

```bash title="连接 Wi-Fi"
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

连接后查看地址并测试:

```bash
ip addr show wlan0
ping www.orangepi.org -I wlan0
```

无线设备节点名不一定都是 `wlan0`,以实际显示为准。

## 静态 IP

官方手册要求**不要修改 `/etc/network/interfaces` 来设置静态 IP**,推荐使用 `nmtui`:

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

## 创建 Wi-Fi 热点(可选)

官方手册提供通过 `create_ap` 创建 Wi-Fi 热点的方法,具体命令与适用镜像见手册对应章节。

## SSH 远程登录

```bash
ssh orangepi@<开发板IP>
```

默认用户名 `orangepi`(或 `root`),默认密码 `orangepi`。首次登录后请修改密码。

## 后续设置

- 首次启动与登录:[快速上手](/docs/products/orangepi-3b/guide/quick-start)
- 网络问题排查:[常见问题 FAQ](/docs/reference/faq)
