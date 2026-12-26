---
title: 网络与 Wi-Fi 扩展
description: Orange Pi 6 双 2.5G 网口配置与 M.2 KEY-E Wi-Fi 模块安装使用。
slug: network
sidebar_position: 4
---

# 网络与 Wi-Fi 扩展

Orange Pi 6 板载 **2 个 2.5G 以太网口**，无线 Wi-Fi / 蓝牙则通过 **M.2 KEY-E** 座子外接模块实现。

## 双 2.5G 以太网

接入 2.5G 交换机/路由器可发挥满速，接普通千兆口也能向下兼容：

```bash title="查看以太网连接速率与 IP"
ip link
ip addr
# 如系统装有 ethtool 可查看协商速率
sudo ethtool eth0 2>/dev/null | grep -i speed
```

网口名称以实际输出为准。静态 IP 推荐用 `nmtui` 设置：

```bash
sudo nmtui
```

在 `Edit a connection` 中把 IPv4 设为 `Manual`，填入 IP/掩码、网关与 DNS，保存后重新激活连接。

## 安装 M.2 KEY-E Wi-Fi 模块

1. **先拔掉电源适配器**，打开/移除 M.2 KEY-E 插槽固定螺丝。
2. 将兼容的 M.2 KEY-E 无线模块斜插入 KEY-E 座子，压下后拧好固定螺丝。
3. 接好无线模块的天线（若模块带外置天线接口，装上天线再开机）。
4. 上电进入系统后用命令确认无线设备是否被识别：

```bash title="检查无线网卡与蓝牙设备"
ip link
nmcli device status 2>/dev/null
rfkill list 2>/dev/null
```

:::note
参数页 Wi-Fi/蓝牙一栏写的是「M.2 KEY-E 座子（需自配模块）」。模块能否被特定系统镜像识别，取决于镜像内是否包含对应芯片的驱动与固件，购买模块时建议参考官方推荐型号。
:::

## 静态 IP 双网口隔离

若把两个 2.5G 口分别用于内网和外网，建议一次只配置一个网口的默认网关，避免两条默认路由互相抢占导致网络不通。
