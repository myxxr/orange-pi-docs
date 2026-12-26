---
title: 网络配置
description: AI Station 双千兆网口、板贴 Wi-Fi/BT 模块与 SSH 网络管理。
slug: network
sidebar_position: 5
---

# 网络配置

AI Station 配备 **2 个千兆 RJ45 网口**（2×1G）和**板贴 Wi-Fi + BT 二合一模块**（Wi-Fi 11ac，支持 2.4GHz/5GHz 双频；蓝牙 BT4.2），可通过有线或无线方式联网。

## 双千兆以太网

两个 RJ45 网口可用于外网接入与内网隔离，或将 AI Station 同时接入办公网与产线设备网：

```bash title="查看网口链路与 IP 地址"
ip link
ip addr
```

连接路由器后若启用 DHCP 会自动获取地址。需要固定 IP 时（例如工业现场固定控制站地址），用 `nmtui` 或 `nmcli` 设置：

```bash
sudo nmtui
```

## 无线 Wi-Fi 与蓝牙

板贴模块规格：WLAN 支持 2.4GHz 和 5GHz、802.11ac 1×1（Wi-Fi 11ac），蓝牙为 BT4.2 版本。如需使用 Wi-Fi 联网：

1. 检查无线网卡是否被识别及未被禁用：

```bash
nmcli device status
rfkill list
```

2. 扫描并连接无线热点：

```bash
sudo nmcli dev wifi
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

## SSH 远程管理

作为个人 AI PC 或边缘服务器，日常管理通常通过 SSH 完成。确保 openEuler 防火墙放行 SSH（22 端口），在局域网电脑执行：

```bash
ssh <用户名>@<AI-Station的IP>
```

若修改了 SSH 端口或禁用了密码登录，请同步调整防火墙规则与客户端密钥配置，避免把自己锁在门外（可保留串口作为兜底入口）。
