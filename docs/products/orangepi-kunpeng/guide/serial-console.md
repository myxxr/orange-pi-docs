---
title: 调试串口
description: Kunpeng Pro 的 Micro USB（CH343P）与 40Pin uart0 串口调试方法（115200）。
slug: serial-console
sidebar_position: 3
---

# 调试串口

Kunpeng Pro 默认使用 **uart0** 作为调试串口，波特率 **115200**。与 AIpro 8T 一样，uart0 的 TX/RX 同时连到了 **40Pin 排针**和**板载 CH343P 芯片引出的 Micro USB 口**。

## 两种连接方式（只能二选一）

:::warning
**两种方式不要同时使用**：同时接 Micro USB 串口线和 40Pin USB-TTL 模块，会导致两路串口信号互相冲突。
:::

### 方式一：Micro USB 直连（官方推荐）

1. 准备一根 **Micro USB 数据线**。
2. 插入 Kunpeng Pro 的 **Micro USB** 调试串口接口（注意不是 PD 供电 Type-C 口），另一端接电脑。
3. 电脑端无需额外接线模块；Windows 若未识别 COM 口，安装 CH343/CH340 驱动。

### 方式二：40Pin uart0

用 **3.3V** USB 转 TTL 模块连接 40Pin 排针上的调试串口（TX 在 **8 号**脚、RX 在 **10 号**脚，GND 接 GND）：

| USB 转 TTL 模块 | Kunpeng Pro 40Pin |
| --- | --- |
| GND | GND |
| RX | TX（8 号引脚） |
| TX | RX（10 号引脚） |

## 串口参数

| 参数 | 值 |
| --- | --- |
| 波特率 | **115200** |
| 数据位 / 停止位 / 校验 | 8 / 1 / None |
| 流控 | **None** |

## Ubuntu 主机设置

手册示例中设备节点可能是 `/dev/ttyUSB0` 或 `/dev/ttyACM0`（以 `ls /dev/ttyUSB* /dev/ttyACM*` 实际为准）：

```bash
sudo apt update
sudo apt install -y putty
sudo putty
```

Serial 页面填入节点和 `115200`，Flow control 选择 `None`，Session 类型选 `Serial` 后 Open。

## Windows MobaXterm 设置

1. MobaXterm → Session → Serial。
2. Serial port 选择实际 COM 号，Speed (bps) 设为 `115200`。
3. 点击 OK 后给开发板上电，看到日志输出后用 `root` / `openEuler` 或 `openEuler` / `openEuler` 登录。
