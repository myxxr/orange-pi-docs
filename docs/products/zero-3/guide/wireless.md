---
title: 无线与蓝牙
description: Orange Pi Zero 3 板载 Wi-Fi 5 与蓝牙 5.0 的连接方法。
slug: wireless
sidebar_position: 9
---

# Orange Pi Zero 3 无线与蓝牙

Orange Pi Zero 3 板载 **Wi-Fi 5 + 蓝牙 5.0**(AW859A 芯片)。

## 确认无线设备

```bash
nmcli device status
rfkill list
```

若被软禁用,可执行 `sudo rfkill unblock wifi` / `sudo rfkill unblock bluetooth`。

## 连接 Wi-Fi

```bash title="扫描 Wi-Fi"
sudo nmcli dev wifi
```

```bash title="连接指定 Wi-Fi"
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

```bash title="查看地址并测试"
ip addr show wlan0
ping www.orangepi.org -I wlan0
```

无线设备节点名不一定为 `wlan0`,以实际输出为准。静态 IP 配置见[网络配置](/docs/products/zero-3/guide/network)。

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

## 创建 Wi-Fi 热点(可选)

官方手册提供了通过 `create_ap` 创建 Wi-Fi 热点的方法,以及首次启动自动连接网络的方法,详见官方手册对应章节。

## 排查

| 现象 | 处理方式 |
| --- | --- |
| 看不到无线设备 | `rfkill list` 检查是否被禁用;确认使用官方镜像 |
| 搜不到 Wi-Fi | `nmcli device wifi rescan` 后重试;确认天线/信号 |
| 蓝牙无法配对 | 确认目标设备处于可配对状态;重启蓝牙服务后重试 |
