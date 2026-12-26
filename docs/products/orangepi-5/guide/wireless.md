---
title: 无线与蓝牙
description: Orange Pi 5 的外接无线方案、Wi-Fi 与蓝牙连接方法。
slug: wireless
sidebar_position: 9
---

# Orange Pi 5 无线与蓝牙

Orange Pi 5 **没有板载 Wi-Fi/蓝牙**,需要通过官方支持的 USB 无线网卡或无线模块扩展。

## 连接 Wi-Fi

确认无线网卡被识别后:

```bash title="查看无线设备状态"
nmcli device status
rfkill list
```

```bash title="扫描并连接"
sudo nmcli dev wifi
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

```bash title="查看地址并测试"
ip addr show wlan0
ping www.orangepi.org -I wlan0
```

无线设备节点名不一定为 `wlan0`,以实际输出为准。静态 IP 配置见[网络配置](/docs/products/orangepi-5/guide/network)。

## 蓝牙

若使用 USB 蓝牙适配器且系统已驱动,可用 `bluetoothctl`:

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

## 排查

| 现象 | 处理方式 |
| --- | --- |
| 看不到无线设备 | 确认 USB 无线网卡已插入并被系统识别;`rfkill list` 检查是否被禁用 |
| 搜不到 Wi-Fi | `nmcli device wifi rescan` 后重试;确认天线/网卡兼容 |
| 蓝牙无法配对 | 确认适配器被识别且目标设备处于可配对状态 |
