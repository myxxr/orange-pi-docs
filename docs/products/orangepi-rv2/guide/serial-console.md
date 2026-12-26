---
title: 调试串口
description: RV2 3Pin 调试串口的接线、115200 波特率与 PuTTY/MobaXterm 设置。
slug: serial-console
sidebar_position: 3
---

# 调试串口

RV2 引出 **3Pin 调试串口（3.3V 电平）**，手册设定波特率为 **115200**。

## 硬件准备

- 3.3V 电平的 USB 转 TTL 模块及杜邦线三根。
- 引脚定义：开发板上的 `GND`、`RX`、`TX`（位置见官方手册引脚图或板边丝印）。

## 接线方法

| USB 转 TTL 模块 | RV2 调试串口 |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

TX 与 RX 需要交叉连接；若上电后串口没有任何日志，可将 TX 和 RX 两根线对调再试。

## 参数设置

| 参数 | 值 |
| --- | --- |
| 波特率 Speed(baud) | **115200** |
| 数据位 / 停止位 / 校验 | 8 / 1 / None |
| 流控 | None |

## Ubuntu PC（PuTTY）

```bash title="确认 USB 转 TTL 设备节点"
ls /dev/ttyUSB*
```

```bash title="安装并打开 PuTTY"
sudo apt update
sudo apt install -y putty
sudo putty
```

- Serial line：`/dev/ttyUSB0`（按实际节点修改）
- Speed：`115200`
- Flow control：选择 `None`，Session 类型选 `Serial` 后点击 Open。

## Windows（MobaXterm）

1. 安装 USB 转 TTL 模块驱动，在设备管理器确认 COM 端口号。
2. 打开 MobaXterm → Session → Serial。
3. Serial port 选择对应 COM 口，Speed (bps) 选择 `115200`。
4. 点击 OK，给开发板重新上电即可看到从 U-Boot 到内核的完整启动日志。

登录用户名 `orangepi` 或 `root`，密码 `orangepi`。
