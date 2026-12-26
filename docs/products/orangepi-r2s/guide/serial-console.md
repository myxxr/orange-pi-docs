---
title: 调试串口
description: R2S 的 3Pin 调试串口（3.3V，115200）接线与终端软件设置。
slug: serial-console
sidebar_position: 3
---

# 调试串口

由于 R2S 没有 HDMI 显示接口，**调试串口是首次查看系统状态、排查网络配置最直接的方式**。

## 串口参数

- 接口：板载 **3Pin 调试串口（DEBUG）**
- 电平：**3.3V**（必须使用 3.3V 电平的 USB 转 TTL 模块）
- 波特率：**115200**

## 接线

对照板上的 DEBUG 排针丝印（GND、RX、TX）交叉接线：

| USB 转 TTL 模块 | R2S 3Pin DEBUG |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

## Ubuntu PC 设置（PuTTY）

1. 确认设备节点：

```bash
ls /dev/ttyUSB*
```

2. 安装并运行 PuTTY：

```bash
sudo apt update
sudo apt install -y putty
sudo putty
```

3. 设置参数：
   - Serial line to connect to：`/dev/ttyUSB0`（改为实际节点名）
   - Speed (baud)：`115200`
   - Flow control：`None`
4. Connection type 选 `Serial`，点击 Open 后给 R2S 上电。

## Windows 设置（MobaXterm）

1. 选择 Session → Serial，选择串口号。
2. 波特率设为 **115200**，点击 OK 打开终端。

上电后可在终端中看到 U-Boot 与内核启动日志。进入系统后用 `root` / `orangepi` 或 `orangepi` / `orangepi` 登录（若进入的是出厂 OpenWrt，以 OpenWrt 系统的账号为准）。
