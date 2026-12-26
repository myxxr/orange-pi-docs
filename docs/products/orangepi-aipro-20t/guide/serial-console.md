---
title: 调试串口
description: AIpro 20T 通过 Type-C USB 调试口或 40Pin uart0 调试串口的方法（115200）。
slug: serial-console
sidebar_position: 4
---

# 调试串口

AIpro 20T 默认调试串口为 **uart0**，波特率 **115200**。与 8T 使用 Micro USB 不同，20T 引出了一个专门的 **Type-C 串口打印口**，另外也可接 40Pin 的 uart0。

## 方法一：Type-C USB 串口（推荐）

板子上有一个标注为串口打印功能的 **Type-C 接口**（参数表中的 `1× Type-C 串口打印功能`）：

1. 准备一根普通的 **Type-C USB 数据线**。
2. 一端插入开发板的 **Type-C USB 调试串口接口**（注意不是 65W PD 供电口，也不是数据传输的 Type-C HOST 口，请按丝印核对），另一端接电脑 USB 口。
3. 在电脑上查看串口设备：
   - Windows：设备管理器查看 COM 口（未识别时装对应 USB 串口驱动）。
   - Ubuntu：查看 `/dev/ttyUSB0` 或 `/dev/ttyACM0`。

## 方法二：40Pin uart0

用 3.3V USB 转 TTL 模块连接 40Pin 排针上的 `uart0`（TX/RX/GND，具体针脚号按官方引脚图）：

```text
USB 转 TTL GND  →  开发板 GND
USB 转 TTL RX   →  开发板 TX
USB 转 TTL TX   →  开发板 RX
```

如果无输出可交换 TX/RX 再试。**建议一次只用一种调试连接方式**，避免多路占用干扰。

## Ubuntu PC 使用 PuTTY

```bash
sudo apt update
sudo apt install -y putty
ls /dev/ttyUSB* /dev/ttyACM* 2>/dev/null
sudo putty
```

设置 `Serial line to connect to` 为 `/dev/ttyUSB0`（或 `/dev/ttyACM0`），`Speed(baud)` 为 **115200**，流控为 **None**。

## Windows 使用 MobaXterm

1. 打开 MobaXterm → Session → Serial。
2. 选择串口号（如 COM3），波特率填 **115200**，流控选 None，点击 OK。
3. 给开发板上电即可看到 U-Boot、内核日志。

登录时使用 `root` / `Mind@123` 或 `HwHiAiUser` / `Mind@123`。登录后可通过 `ip addr show` 查看两个 2.5G 网口的 IP。
