---
title: 四网口网络配置
description: R2S 的 2 个千兆 + 2 个 2.5G 网口测试、IP 查看与静态 IP 设置。
slug: network
sidebar_position: 4
---

# 四网口网络配置

R2S 最核心的硬件特性是 **4 个有线以太网口**（两个千兆口、两个 2.5G 口）。官方手册说明这四个网口的测试方法是一样的。

## 网口 DHCP 测试

1. 将网线一端插入要测试的以太网口，另一端接入路由器并确保网络畅通。
2. 系统启动后默认通过 DHCP 自动给以太网卡分配 IP，不需要额外配置。
3. 在系统中查看获取到的地址：

```bash title="查看所有网口 IP 地址"
ip addr
```

4. 测试网络连通性：

```bash
ping -c 4 223.5.5.5
```

## 区分四个网口

四个物理网口在系统中的接口名（如 `eth0`、`eth1` 等）请用 `ip link` 和插拔网线观察链路状态（`UP` / `LOWER_UP`）来对应：

```bash title="查看网口连接状态"
ip link
```

做软路由（OpenWrt）时，请先在 `/etc/config/network` 或 LuCI 后台确认哪个物理口绑定为 `WAN`、哪几个绑定为 `LAN`，不要随意互换 WAN/LAN 网线后无法登录管理页。

## 设置静态 IP

手册中使用 NetworkManager / `nmtui` 方式设置静态 IP。进入交互界面：

```bash
sudo nmtui
```

选择 `Edit a connection` → 选中对应网口的连接 → 将 IPv4 配置改为 `Manual` → 填写 IP 地址、前缀长度、网关和 DNS → 保存并激活连接（Deactivate 后重新 Activate）。

## 静态 IP 与软路由网关建议

- 如果把 R2S 用作二级路由或主路由，建议给 WAN 口设置静态 IP（或运营商要求的 PPPoE 拨号），给 LAN 口设置固定内网段（如 `192.168.100.1`）并开启 DHCP 服务。
- 修改网口 IP 后，SSH 连接会断开，请用新 IP 重新登录。
