---
title: 无线与蓝牙
description: Orange Pi 5 Plus 的无线模块扩展、Wi-Fi 与蓝牙连接方法。
slug: wireless
sidebar_position: 9
---

# Orange Pi 5 Plus 无线与蓝牙

Orange Pi 5 Plus **没有板载 Wi-Fi/蓝牙**,需要安装 M.2 E-KEY(2230) Wi-Fi 6/BT 模块或使用 USB 无线网卡。

## 安装无线模块

- 板载 M.2 E-KEY 插槽(PCIe 2.0 x1/PCM/UART/USB 2.0),支持 2230 规格 Wi-Fi 6/BT 模块。
- 安装或更换模块前请断开电源;具体模块兼容性与安装方式以官方用户手册「M.2 E-Key PCIe WIFI6+蓝牙模块的使用方法」为准。

## 连接 Wi-Fi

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

无线设备节点名不一定为 `wlan0`,以实际输出为准。静态 IP 配置见[网络配置](/docs/products/orangepi-5-plus/guide/network)。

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

## 排查

| 现象 | 处理方式 |
| --- | --- |
| 看不到无线设备 | 确认已安装兼容的 M.2 E-KEY 或 USB 无线网卡;`rfkill list` 检查是否被禁用 |
| 搜不到 Wi-Fi | `nmcli device wifi rescan` 后重试;确认天线已连接 |
| 蓝牙无法配对 | 确认目标设备处于可配对状态;重启蓝牙服务后重试 |
