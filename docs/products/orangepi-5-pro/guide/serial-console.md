---
title: 调试串口
description: Orange Pi 5 Pro 调试串口(位于 40Pin)接线、波特率与电脑端连接方法。
slug: serial-console
sidebar_position: 5
---

# Orange Pi 5 Pro 调试串口

调试串口用于查看启动日志和登录系统,是排查「上电无显示」「反复重启」最有效的手段。本页按官方用户手册(v1.3)整理。

## 位置说明

Orange Pi 5 Pro 的**调试 UART 包含在 40Pin 扩展口内**,没有独立的 3Pin 调试座。请对照官方手册 40Pin 引脚图找到对应的 GND、TX、RX 引脚。

## 硬件准备

- **3.3V USB 转 TTL 模块**(电平必须是 3.3V)
- 杜邦线若干
- 模块需支持 **1500000** 波特率

## 接线

| USB 转 TTL 模块 | 开发板调试串口(40Pin 中) |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

TX/RX 需要交叉连接;如果无输出可交换 TX/RX 再试。

## 波特率

Orange Pi 5 Pro 的调试串口波特率为 **1500000**。

## Ubuntu 电脑(PuTTY)

```bash title="确认设备节点"
ls /dev/ttyUSB*
```

```bash title="安装并运行 PuTTY"
sudo apt update
sudo apt install -y putty
sudo putty
```

Serial 页面设置:

- Serial line to connect to:`/dev/ttyUSB0`(按实际节点修改)
- Speed(baud):`1500000`
- Flow control:`None`

回到 Session 页面,Connection type 选择 `Serial`,点击 Open 后给开发板上电即可看到日志。

## Windows 电脑(MobaXterm)

1. 安装 USB 转 TTL 模块驱动。
2. 打开 MobaXterm → Session → Serial。
3. 选择实际 COM 口,波特率 `1500000`,点击 OK。
4. 给开发板上电查看日志。

## 常见问题

- 无输出:检查 TX/RX 是否接反、模块是否为 3.3V、波特率是否 1500000、40Pin 引脚是否对准。
- 乱码:确认波特率与流控参数正确。
- 登录:用户名 `orangepi` / `root`,默认密码 `orangepi`。

更多排查见[常见问题 FAQ](/docs/products/orangepi-5-pro/guide/faq)。
