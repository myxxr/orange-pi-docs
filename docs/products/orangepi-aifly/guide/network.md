---
title: 网络与数据回传
description: AIFLY 千兆以太网与 Wi-Fi 5 网络配置及 SSH 远程管理。
slug: network
sidebar_position: 5
---

# 网络与数据回传

AIFLY 配备 **千兆以太网口**（RTL8211F PHY，RGMII 接口）以及 **Wi-Fi 5 + BT 5.0** 无线网络，适合地面调试走网线、飞行/移动作业走无线回传。

## 有线以太网（千兆）

插入网线后检查 IP 地址与链路：

```bash title="查看网络接口与地址"
ip addr
ip link
```

若需要通过路由器访问外网，默认 DHCP 会自动分配网关与 DNS；使用静态 IP 可执行 `sudo nmtui` 图形化修改。

## Wi-Fi 5 连接

在 Ubuntu 22 系统中使用 `nmcli` 连接无线网络：

```bash title="扫描并连接 Wi-Fi"
sudo nmcli dev wifi
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

连接成功后查看无线网卡 IP（接口名以 `ip link` 实际输出为准）：

```bash
ip addr
ping -c 4 www.orangepi.org
```

## SSH 远程登录

作为机载设备，平时装机后往往没有显示器和键盘，SSH 是主要的管理方式：

1. 先在地面调试阶段用显示器或路由器后台查到 AIFLY 的 IP 地址。
2. 在电脑上执行（用户名以你所用 Ubuntu 22 镜像的默认账户为准）：

```bash
ssh <用户名>@<开发板IP>
```

3. 机载使用时如果通过 Wi-Fi 与地面站直连，建议把开发板 Wi-Fi 配置为与图传/地面站一致的固定局域网网段，避免每次上电 IP 变化导致地面站找不到板子。
