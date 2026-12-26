---
title: 网络与 4G/5G 扩展
description: Orange Pi O1 双千兆网口、Wi-Fi 6E 与 M.2 B-KEY 4G/5G 通信模块扩展。
slug: network-4g5g
sidebar_position: 4
---

# 网络与 4G/5G 扩展

Orange Pi O1 的网络扩展能力面向边缘联网场景：有线有 **双千兆网口**，无线同时提供**板载 Wi-Fi 6E + BT 5.3** 与 **M.2 B-KEY 4G/5G 蜂窝通信插槽**。

## 双千兆以太网

板载两个千兆网口（PHY 芯片均为 YT8531C），可用于 WAN/LAN 分离或内网数据回传：

```bash title="查看两个网口的链路状态与 IP"
ip link
ip addr
```

系统默认若启用 DHCP 会自动分配地址；多网口静态配置建议使用 `nmtui`：

```bash
sudo nmtui
```

## Wi-Fi 6E + 蓝牙 5.3

板载二合一无线模块（Wi-Fi 6E + BT 5.3、BLE）。连接 Wi-Fi：

```bash title="使用 NetworkManager 连接 Wi-Fi"
sudo nmcli dev wifi
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

注意 Wi-Fi 6E 的 6GHz 频段在国内可用性与路由器支持有关，若搜不到 6GHz SSID 请先用 2.4GHz 或 5GHz 频段测试。

## M.2 B-KEY 4G/5G 模块扩展

板载专门的 **M.2 B-KEY Socket** 用于安装 **4G / 5G 蜂窝通信模块**（不是 M.2 NVMe SSD 插槽！）：

1. 断电后将 4G/5G 模块斜插入 M.2 B-KEY 座并固定。
2. 安装配套的 4G/5G 天线（4G/5G 模块通常需要多根主/分集天线及 GNSS 天线才能正常工作）。
3. 插入 SIM 卡（若模组配套转接板或 SIM 卡槽已装卡），确认流量卡已激活且有信号覆盖。
4. 开机进入 Linux 后检查 USB 设备枚举：

```bash title="检查 4G/5G 模块是否通过 USB 被识别"
lsusb
```

多数 M.2 5G 模组通过 USB 通道与主板通信，识别后按模组厂商说明使用 `ModemManager` / `mmcli` 或 `quectel-CM` 等拨号工具建立数据连接。具体兼容模组列表请以官方资料说明为准。
