---
title: 无线与蓝牙
description: Orange Pi 4 Pro 板载 Wi-Fi 6 与蓝牙 5.4 的连接与排查方法。
slug: wireless
sidebar_position: 13
---

# Orange Pi 4 Pro 无线与蓝牙

Orange Pi 4 Pro 板载 Wi-Fi + 蓝牙二合一模块:支持 **Wi-Fi 6** 与 **蓝牙 5.4(BLE)**。

## 确认无线设备

```bash
nmcli device status
rfkill list
```

如果无线被软禁用,可执行:

```bash
sudo rfkill unblock wifi
sudo rfkill unblock bluetooth
```

## 连接 Wi-Fi

```bash title="扫描附近 Wi-Fi"
sudo nmcli dev wifi
```

```bash title="连接指定 Wi-Fi"
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

```bash title="查看连接与 IP"
nmcli connection show --active
ip addr show wlan0
```

设备节点名不一定为 `wlan0`,以实际输出为准。静态 IP 配置见[网络配置](/docs/products/orangepi-4-pro/guide/network)。

## 蓝牙

系统使用 BlueZ 时可用 `bluetoothctl` 进行扫描与配对:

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

配对完成后可用 `disconnect <MAC>` 断开。部分桌面环境自带蓝牙管理界面,可直接使用图形界面操作。

:::note
蓝牙扫描、配对与具体协议支持以系统镜像和官方手册为准;不是所有蓝牙设备都能开箱即用,遇到兼容性问题请更换设备对照测试。
:::

## 排查

| 现象 | 处理方式 |
| --- | --- |
| 没有无线设备 | `rfkill list` 检查是否被禁用;确认使用官方镜像 |
| 连接 Wi-Fi 失败 | 确认密码正确、信号强度足够;可尝试 `nmcli device wifi rescan` |
| 蓝牙扫描不到设备 | 确认目标设备处于可配对状态;重启蓝牙服务后重试 |
