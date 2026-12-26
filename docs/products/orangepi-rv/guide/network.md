---
title: 网络配置
description: RV 千兆以太网、Wi-Fi 5（AP6256）连接与网络排查。
slug: network
sidebar_position: 5
---

# 网络配置

RV 板载千兆以太网口（PHY 芯片 YT8531C）和 AP6256 无线模组（Wi-Fi 5 + BT 5.0，SDIO 2.0 接口）。

## 有线网络

插上网线后检查是否通过 DHCP 获得地址：

```bash title="查看 IP 与路由"
ip addr
ip route
```

测试连通性：

```bash
ping -c 4 223.5.5.5
```

## 无线 Wi-Fi

在 Debian 系统中使用 `nmcli` 连接（若镜像未预装 nmcli 请先确认网络管理工具）：

```bash title="扫描并连接 Wi-Fi"
sudo nmcli dev wifi
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

无线接口名称以 `ip link` 实际输出为准（可能是 `wlan0` 或其他名称）。

## 静态 IP

推荐使用图形终端工具 `nmtui` 修改：

```bash
sudo nmtui
```

选择 `Edit a connection` → 选择连接 → IPv4 设为 `Manual` → 填入 IP 地址、网关、DNS → 保存并重新激活连接。

## 无法联网排查

1. 确认系统已成功进入（绿灯闪烁，串口能看到登录提示）。
2. 有线网口灯不亮：检查水晶头和路由器端口。
3. 网口有链路但无法上网：检查 `ip route` 是否有默认网关、`/etc/resolv.conf` 中 DNS 是否正确。
