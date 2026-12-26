---
title: 调试串口
description: AI Station 3Pin 调试串口的位置（参考官方引脚图 GND/RX/TX）与连接方法。
slug: serial-console
sidebar_position: 3
---

# 调试串口

AI Station 板载 **3Pin 调试串口排针**，用于在系统无法启动或需要查看底层日志时连接电脑终端。

## 串口位置与引脚定义

在官网的 **Orange Pi AI Station 引脚图**（左下方独立的小插座放大图）中，明确标注了这组 3Pin 调试串口的三个信号顺序：

```text
GND   （地线）
RX    （接收）
TX    （发送）
```

请对照实物排针旁丝印与[GPIO 与排针页](/docs/products/orangepi-ai-station/guide/gpio)中的官方引脚图找到对应三根针脚。

## 接线

使用 **3.3V** 电平的 USB 转 TTL 模块和杜邦线：

| USB 转 TTL 模块 | AI Station 3Pin 串口 |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

## 波特率与软件设置

官网参数页未给出调试串口的具体波特率数值。请在官方用户手册「调试串口的使用方法」章节中确认波特率（昇腾/鲲鹏类板卡常见为 `115200`，但**请以手册实际标称值为准**设置，不要凭猜测排除乱码）。除波特率外其余参数按常规设置：

- 数据位 `8`、停止位 `1`、校验位 `None`
- **流控（Flow Control）设为 `None`**

### 电脑端软件示例

Windows 下用 MobaXterm：Session → Serial → 选择 COM 口 → 输入手册标称波特率 → OK。Ubuntu 下可用 PuTTY 并执行 `ls /dev/ttyUSB*` 确认设备节点。
