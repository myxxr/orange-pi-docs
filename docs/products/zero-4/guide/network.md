---
title: 网络配置
description: Orange Pi Zero 4 的千兆网口、Wi-Fi 6、蓝牙、静态 IP 与 SSH 配置。
slug: network
sidebar_position: 4
---

# Orange Pi Zero 4 网络配置

Orange Pi Zero 4 板载 **RJ45 千兆以太网口(YT8531C)** 与 **Wi-Fi 6 + 蓝牙 5.4** 模块,支持有线和无线两种联网方式。

## 有线网络

插入网线后默认通过 DHCP 自动获取 IP:

```bash
ip a
```

测试连通性:

```bash
ping -c 4 223.5.5.5
```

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

无线设备节点名不一定为 `wlan0`,以实际输出为准。若信号较弱,请连接板载 IPEX 天线座上的外接天线。

## 蓝牙

系统使用 BlueZ 时可用 `bluetoothctl`:

```bash
bluetoothctl
```

```text title="bluetoothctl 常用命令"
power on
agent on
scan on
devices
pair <设备MAC地址>
trust <设备MAC地址>
connect <设备MAC地址>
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

默认用户名 `orangepi`(或 `root`),默认密码 `orangepi`(以镜像说明为准)。首次登录后请修改密码。

## 排查

| 现象 | 处理方式 |
| --- | --- |
| 网口不亮 | 检查网线、路由器端口与供电 |
| 看不到无线设备 | `rfkill list` 检查是否被禁用;确认天线已连接 |
| 搜不到 Wi-Fi | `nmcli device wifi rescan` 后重试 |
| 蓝牙无法配对 | 确认目标设备处于可配对状态;重启蓝牙服务后重试 |

## 下一步

- [快速上手](/docs/products/zero-4/guide/quick-start)
- [GPIO 与扩展接口](/docs/products/zero-4/guide/gpio)
- [常见问题 FAQ](/docs/reference/faq)
