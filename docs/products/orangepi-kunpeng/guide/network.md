---
title: 网络与远程登录
description: Kunpeng Pro openEuler 默认静态 IP 192.168.10.8 的修改、Wi-Fi 天线安装、SSH 与 VNC。
slug: network
sidebar_position: 5
---

# 网络与远程登录

Kunpeng Pro 板载千兆以太网（RTL8211F）与 Wi-Fi 5 + 蓝牙 4.2（欧智通 6221BUUC 模组）。网络配置是新手最容易卡住的地方，因为**默认镜像把网口设成了固定 IP**。

## 有线网络：默认静态 IP 192.168.10.8

官方手册网络测试章节说明，最新版本 openEuler 镜像默认 `eth0` 静态 IP 为：

```text
IP 地址：192.168.10.8
子网掩码：255.255.255.0
```

查看方式：

```bash title="查看当前网口 IP 配置"
ifconfig eth0
ip addr
```

如果电脑和开发板直连网线，可将电脑有线网卡设为 `192.168.10.1` / 掩码 `255.255.255.0` 后 `ssh root@192.168.10.8`；如果要接入现有局域网路由器，请改为 DHCP 或改成局域网内空闲静态 IP。

### 修改 IP（以 NetworkManager 环境为例）

先查看连接名称：

```bash
nmcli connection show
```

再修改连接（若镜像使用网络服务脚本，请参考 `nmtui` 图形界面工具或 `/etc/sysconfig/network-scripts/` 下配置）：

```bash
sudo nmtui
```

在 `nmtui` 中选择 `Edit a connection` → 选中以太网连接 → 把 IPv4 配置改为 `Automatic (DHCP)`（或填写局域网内的 Manual 地址、网关、DNS）→ 保存并重新激活连接。

## Wi-Fi 天线安装

手册「WIFI 蓝牙天线使用注意事项」专门强调天线要正确安装：
- 天线接头对准主板 IPEX 座轻轻压合，再把外置天线拧到 SMA 座上。
- 务必先装好天线再开机使用 Wi-Fi，避免射频不匹配导致信号弱。

连接 Wi-Fi 可用 `nmtui` 或在桌面网络图标中选择无线网络。

## SSH 与 VNC 远程登录

- **SSH**：手册系统使用说明中包含 SSH 远程登录方法（`ssh root@<开发板IP>`）。如果连不上，先确认 IP 是否还是默认的 `192.168.10.8`、网线是否在同一网段，并用串口确认 sshd 已运行。
- **VNC 桌面**：手册 3.7 节提供了 VNC 远程登录方法（手册建议在 VNC 客户端中将图像质量从“自动”改为“高”以获得更清晰的画面）。使用前先在开发板端确认 VNC 服务已启动并设置访问密码。
