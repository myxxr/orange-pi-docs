---
title: 无线与蓝牙
description: Orange Pi 4 Pro 板载 Wi-Fi 6 与蓝牙 5.4 的连接、用 create_ap 创建 Wi-Fi 热点，以及桌面版/服务器版蓝牙配对与排查方法。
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

> 不要通过修改 `/etc/network/interfaces` 连接 Wi-Fi；终端连 Wi-Fi 推荐用 `nmcli dev wifi` / `sudo nmcli dev wifi connect <名称> password <密码>`，或 `sudo nmtui` 的 `Activate a connection`。

## 用 create_ap 创建 Wi-Fi 热点

官方 Linux 镜像预装了 `create_ap`，可以把开发板变成 Wi-Fi 热点（支持 NAT 和 bridge 两种模式，自动调用 hostapd、dnsmasq、iptables）。基本格式：

```text
create_ap [options] <wifi-interface> <interface-with-internet> <access-point-name> [<passphrase>]
```

**NAT 模式**（网口与 Wi-Fi 在不同网段，Wi-Fi 默认分配 `192.168.12.0/24`，热点网关为 `192.168.12.1`）：以下命令以 `wlan0` 为无线网卡、`eth0` 为上行网卡，创建热点 `orangepi`，密码 `orangepi`：

```bash
sudo create_ap -m nat wlan0 eth0 orangepi orangepi --no-virt
```

看到 `wlan0: AP-ENABLED` 即创建成功。可选参数：

```bash
# 指定热点网段为 192.168.2.1
sudo create_ap -m nat wlan0 eth0 orangepi orangepi -g 192.168.2.1 --no-virt
# 创建 5GHz 频段热点（默认 2.4GHz）
sudo create_ap -m nat wlan0 eth0 orangepi orangepi --freq-band 5 --no-virt
# 隐藏 SSID
sudo create_ap -m nat wlan0 eth0 orangepi orangepi --hidden --no-virt
```

**bridge 模式**：

```bash
sudo create_ap -m bridge wlan0 eth0 orangepi orangepi --no-virt
```

同样支持 `--freq-band 5`、`--hidden` 等参数。更详细的选项可用 `create_ap -h` 查看。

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

配对完成后可用 `disconnect <MAC>` 断开。

### 桌面版镜像

点击桌面右上角的蓝牙图标 → 选择适配器；如提示确认选择 `Yes`；在适配器设置里把 `Visibility Setting` 设为 `Always visible` 后关闭。然后打开蓝牙设备配置界面，点 `Search` 扫描周围设备，右键目标设备选择 `Pair` 配对，桌面右上角和手机端分别确认即可。配对后右键设备选择 `Send a File` 可发送文件。

### 服务器版镜像

先安装 bluez 并用 `hciconfig` 确认蓝牙设备节点（出现 `hci0` 且为 `UP RUNNING` 说明初始化正常）：

```bash
sudo apt update && sudo apt install -y bluez
hciconfig -a
```

之后用上面的 `bluetoothctl` 命令扫描、配对和连接即可。部分桌面环境自带蓝牙管理界面，可直接使用图形界面操作。

:::note
蓝牙扫描、配对与具体协议支持以系统镜像和官方手册为准;不是所有蓝牙设备都能开箱即用,遇到兼容性问题请更换设备对照测试。Android 13 下的 Wi-Fi 与热点设置见 [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)。
:::

## 排查

| 现象 | 处理方式 |
| --- | --- |
| 没有无线设备 | `rfkill list` 检查是否被禁用;确认使用官方镜像 |
| 连接 Wi-Fi 失败 | 确认密码正确、信号强度足够;可尝试 `nmcli device wifi rescan` |
| 蓝牙扫描不到设备 | 确认目标设备处于可配对状态;重启蓝牙服务后重试 |
