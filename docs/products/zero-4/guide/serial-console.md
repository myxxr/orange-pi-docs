---
title: 调试串口
description: Orange Pi Zero 4 调试串口接线与电脑端连接方法。
slug: serial-console
sidebar_position: 3
---

# Orange Pi Zero 4 调试串口

调试串口用于查看启动日志与登录系统。Zero 4 的调试串口引脚位置与波特率请以官方用户手册为准;本页给出通用的连接方法。

## 硬件准备

- **3.3V USB 转 TTL 模块**(电平必须是 3.3V,推荐 CH340)
- 杜邦线若干
- 模块需支持官方手册标注的调试波特率

## 接线

| USB 转 TTL 模块 | 开发板调试串口 |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

TX/RX 需要交叉连接,GND 对 GND;接线前请断开电源。若没有输出,可交换 TX/RX 再试。

## 查找调试串口

Zero 4 板载 26Pin 与 13Pin 扩展接口均包含 UART 功能,但调试串口是否为其中某组 UART、以及对应引脚与波特率,请查阅官方用户手册/引脚图确认后再接线,不要凭猜测连接。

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
- Speed(baud):按官方手册填写(以手册为准)
- Flow control:`None`

## Windows 电脑(MobaXterm)

1. 安装 USB 转 TTL 模块驱动。
2. 打开 MobaXterm → Session → Serial。
3. 选择实际 COM 口,填写官方手册标注的波特率,点击 OK。
4. 给开发板上电查看启动日志。

## 常见问题

- 无输出:检查 TX/RX 是否接反、模块是否为 3.3V、波特率是否正确。
- 乱码:确认波特率与流控参数正确,并确认 GND 共地。
- 登录:用户名 `orangepi` / `root`,默认密码 `orangepi`(以镜像说明为准)。

更多见[快速上手](/docs/products/zero-4/guide/quick-start)与[常见问题 FAQ](/docs/reference/faq)。
