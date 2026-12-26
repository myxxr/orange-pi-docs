---
title: 调试串口
description: AIpro 8T 通过 Micro USB 或 40Pin uart0 连接串口的两种方式与 115200 波特率。
slug: serial-console
sidebar_position: 3
---

# 调试串口

AIpro 8T 默认使用 **uart0** 作为调试串口，波特率为 **115200**。它的 TX/RX 同时连到两处硬件，因此有两种连接方法，**二选一，切勿同时使用**。

## 方法一：Micro USB 直连（官方推荐）

板载了 **CH343P** USB 转串口芯片，串口信号被引出到 Micro USB 接口。

1. 用一根 **Micro USB 数据线**连接开发板的 Micro USB 接口与电脑 USB 口（这个 Micro USB 口用于串口打印，不是供电口）。
2. 在电脑上确认串口节点：
   - Windows：设备管理器里查看新增的 COM 口（未识别时装 CH343/CH340 驱动）。
   - Ubuntu：通常是 `/dev/ttyUSB0` 或 `/dev/ttyACM0`。

## 方法二：40Pin 排针 uart0

不用 Micro USB 时，也可以用 3.3V USB 转 TTL 模块接 40Pin：

| USB 转 TTL 模块 | AIpro 8T 40Pin 引脚 |
| --- | --- |
| GND | GND（如 6 号引脚，以引脚图为准） |
| RX | TX（**8 号引脚**） |
| TX | RX（**10 号引脚**） |

:::warning
**不要同时连接 Micro USB 串口和 40Pin uart0**：两种方式共用同一组 uart0 TX/RX 信号线，同时接入可能互相干扰导致乱码或无输出。
:::

## 串口软件参数

| 参数 | 值 |
| --- | --- |
| 波特率 Speed(baud) | **115200** |
| 数据位 / 停止位 / 校验 | 8 / 1 / None |
| 流控 Flow control | **None**（关闭 RTS/CTS） |

Ubuntu 下安装并启动 PuTTY：

```bash
sudo apt update
sudo apt install -y putty
ls /dev/ttyUSB* /dev/ttyACM* 2>/dev/null
sudo putty
```

Serial line 填实际节点（`/dev/ttyUSB0` 或 `/dev/ttyACM0`），Speed 填 `115200`。Windows 可用 MobaXterm（Session → Serial → 选择 COM 口，波特率 115200）。上电后看到日志，出现登录提示时用 `root` / `Mind@123` 登录。

## 无输出排查

- 确认连接的是 **Micro USB 数据口**而不是电源 Type-C 口。
- 确认串口软件流控为 None、波特率 115200。
- 若同时接了 40Pin 串口模块，先拔掉其中一种。
