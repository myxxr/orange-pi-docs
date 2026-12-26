---
title: 网络配置
description: RV2 双千兆网口、Wi-Fi 5（AP6256）连接与静态 IP 设置。
slug: network
sidebar_position: 5
---

# 网络配置

RV2 配备两个千兆以太网口（PHY 芯片 YT8531C-CA）和 AP6256 无线模组（Wi-Fi 5 + BT 5.0/BLE）。

## 有线网络（双千兆）

插入网线后默认通过 DHCP 自动获取 IP：

```bash title="查看两个以太网口状态与地址"
ip addr
```

测试外网连通性：

```bash
ping -c 4 www.orangepi.org
```

同时接两个网口时如需分别绑定不同网段，建议用 `ip route` 查看和配置各自路由表。

## 无线 Wi-Fi

使用 NetworkManager 的 `nmcli` 命令扫描和连接：

```bash title="扫描附近 Wi-Fi"
sudo nmcli dev wifi
```

```bash title="连接指定 Wi-Fi"
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

```bash title="查看 wlan0 地址(节点名以实际为准)"
ip addr show wlan0
```

## 静态 IP 配置

推荐使用 `nmtui` 交互式设置，避免直接改 `/etc/network/interfaces` 不生效：

```bash
sudo nmtui
```

选择 `Edit a connection` → 选择对应连接 → IPv4 改为 `Manual` → 填写 IP/掩码、网关和 DNS → 保存并重新激活连接。

## 网络相关排查

- 网口灯不亮：检查网线是否插紧、交换机/路由器端口是否正常（RV2 网口指示灯由网口芯片控制，有数据传输时闪烁）。
- Wi-Fi 搜不到：确认镜像已加载无线驱动并运行 `ip link` 查看无线网卡节点是否存在。
