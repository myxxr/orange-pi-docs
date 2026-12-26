---
title: 双 5G 网络与 Wi-Fi 扩展
description: Orange Pi 6 Plus 双 5G 以太网配置与 M.2 KEY-E Wi-Fi 模块使用。
slug: network
sidebar_position: 4
---

# 双 5G 网络与 Wi-Fi 扩展

Orange Pi 6 Plus 配备 **2× 5G 以太网口**（PCIe 网口），网络吞吐能力是它相比 Orange Pi 6（双 2.5G）最显著的提升之一。

## 双 5G 以太网

5G 网口要跑满 5Gbps 速率，需要满足全链路条件：
- 对端交换机或电脑网口也支持 5G/2.5G 速率；
- 使用合格的超五类（Cat5e）或六类（Cat6）网线，且线序良好。

在 Linux 下查看协商速率与 IP：

```bash title="查看网口 IP 与协商速率"
ip addr
sudo ethtool eth0 2>/dev/null | grep -E "Speed|Duplex"
```

如果 5G 网口只协商到 1000Mbps 或 2500Mbps，通常是网线质量、水晶头接触或对端设备上限导致，更换成品六类跳线再试。

### 配置静态 IP

```bash
sudo nmtui
```

在 `nmtui` 中为两个网口分别设置 IPv4 参数并保存。若双口同时上联，请留意默认路由优先级（`metric`），避免数据包从错误的网口回包。

## Wi-Fi 扩展（M.2 KEY-E）

板载 **M.2 KEY-E** 座子用于安装 Wi-Fi / 蓝牙模块（需自配）：

1. 断电后把 M.2 KEY-E 模块插入插槽并用螺丝固定。
2. 安装天线并确保接口接触良好。
3. 进入系统后用 `nmcli device status` 和 `rfkill list` 检查设备与软/硬禁用状态。
4. 若模块硬件已被识别但 `nmcli` 看不到 Wi-Fi，可能是系统镜像缺少该无线芯片的驱动或固件包，请查阅官方系统适配说明。

## 5G 网络典型用途

- **高速 NAS / 文件服务器**：配合双 PCIe 4-Lane NVMe SSD，5G 网口的带宽才不会成为瓶颈。
- **链路聚合或双 WAN 负载**：可把两个 5G 口分别配置为不同网段或绑定做链路聚合（需对端交换机支持）。
