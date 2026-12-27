---
title: 网络配置
description: Orange Pi 4 Pro 的千兆以太网、板载 Wi-Fi 6、静态 IP 与 SSH 配置。
slug: network
sidebar_position: 12
---

# Orange Pi 4 Pro 网络配置

Orange Pi 4 Pro 板载千兆以太网口(支持 PoE 供电)以及 Wi-Fi 6 + 蓝牙 5.4 模块。

## 有线网络

插入网线后默认通过 DHCP 自动获取 IP，不需要任何设置。查看 IP：

```bash
ip a s eth0
```

:::note
**Debian 12 的网卡名不同**：Debian Bookworm 系统中有线网卡名为 `end0` 而不是 `eth0`，命令请相应改为 `ip a s end0`、`ping -i end0` 等。Ubuntu 与 Debian 11 为 `eth0`。
:::

看到 `192.168.x.x` 形式的 `inet` 地址即表示已获取。测试连通性（`Ctrl+C` 结束）：

```bash
ping www.baidu.com -I eth0
```

### 找不到 IP 时的排查顺序

1. 看开发板绿灯是否在闪烁——闪烁一般说明 Linux 已正常启动；只亮红灯或都不亮说明系统没有正常启动。
2. 检查网线是否插紧，换一根网线或换一个路由器网口。
3. 换路由器测试（路由器未分配 IP 或列表不显示的情况较常见）。
4. 仍不行就接 HDMI 显示器或调试串口，用 `ip a s eth0`（Debian 12 为 `end0`）直接查看。

### PoE 供电说明

板载以太网口支持 PoE 供电(需对端 PoE 交换机或供电器支持)。具体 PoE 供电标准与功率请以官方手册为准;Type-C 仍是官方推荐的默认供电方式。

## Wi-Fi

:::warning
**不要通过修改 `/etc/network/interfaces` 来连接 Wi-Fi**，这种方式连接 Wi-Fi 会有问题；请使用 `nmcli`、`nmtui` 或桌面右上角的网络图标。
:::

```bash title="扫描 Wi-Fi"
nmcli dev wifi
```

```bash title="连接 Wi-Fi"
sudo nmcli dev wifi connect wifi_name password wifi_passwd
```

也可以在终端里运行图形化的 `nmtui`：选择 `Activate a connection` → 选择 Wi-Fi → 按 Tab 定位到 `Activate` 回车 → 输入密码连接。连接成功后热点名称前会显示 `*`；注意在 minicom 等部分串口软件中 `nmtui` 无法正常显示界面，此时请使用上面的 `nmcli` 命令。

连接后查看地址并测试：

```bash
ip a s wlan0
ping www.orangepi.org -I wlan0
```

无线设备节点名不一定都是 `wlan0`，以实际显示为准。桌面版可点击桌面右上角的网络图标，在 `More networks` 中选择热点并输入密码。更多无线与蓝牙设置见[无线与蓝牙](/docs/products/orangepi-4-pro/guide/wireless)。

## 静态 IP

建议使用 `nmtui` 设置静态 IP,不要直接修改 `/etc/network/interfaces`:

```bash
sudo nmtui
```

选择 `Edit a connection` → 选择要配置的连接 → `Edit` → 将 IPv4 改为 `Manual` → 填写地址、网关、DNS → 保存并重新激活。

也可以用 `nmcli`:

```bash
nmcli connection show
sudo nmcli connection modify "Wired connection 1" \
  ipv4.method manual \
  ipv4.addresses 192.168.1.50/24 \
  ipv4.gateway 192.168.1.1 \
  ipv4.dns 223.5.5.5
sudo nmcli connection up "Wired connection 1"
```

连接名称以 `nmcli connection show` 输出为准。

## SSH 远程登录

```bash
ssh orangepi@<开发板IP>
```

默认用户 `orangepi`(或 `root`),默认密码 `orangepi`。首次登录后请修改密码。

## 排查要点

| 现象 | 排查方向 |
| --- | --- |
| `ip a` 看不到 IP | 确认网线插好、等待 DHCP;查看 `nmcli device status` |
| 搜不到 Wi-Fi | `nmcli device status` 确认无线设备存在;检查无线是否被禁用 |
| SSH 连不上 | 确认 IP 正确、电脑与开发板同网段、默认密码输入无误 |

更多见[常见问题 FAQ(4 Pro)](/docs/products/orangepi-4-pro/guide/faq)。
