---
title: 调试串口
description: Orange Pi 5 调试串口接线、波特率与电脑端连接方法。
slug: serial-console
sidebar_position: 5
---

# Orange Pi 5 调试串口

调试串口用于查看启动日志和登录系统,是排查「上电无显示」「反复重启」最有效的手段。本页按官方用户手册(v2.2)整理。

## 硬件准备

- **3.3V USB 转 TTL 模块**
- 官方手册建议使用 **CH340** 芯片,不要使用 CP2102、PL2303 类型
- 模块必须支持 **1500000** 波特率
- 杜邦线若干

## 接线

| USB 转 TTL 模块 | 开发板调试串口 |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

TX/RX 交叉连接,GND 对 GND。

## 波特率

Orange Pi 5 的调试串口波特率为 **1500000**。

## Ubuntu 电脑(PuTTY)

```bash title="确认设备节点"
ls /dev/ttyUSB*
```

```bash title="安装并运行 PuTTY"
sudo apt update
sudo apt install -y putty
sudo putty
```

在 Serial 页面设置:

- Serial line to connect to:`/dev/ttyUSB0`(按实际节点修改)
- Speed(baud):`1500000`
- Flow control:`None`

回到 Session 页面,Connection type 选择 `Serial`,点击 Open,再给开发板上电即可看到日志。

## Windows 电脑(MobaXterm)

1. 安装 USB 转 TTL 模块的驱动。
2. 打开 MobaXterm → Session → Serial。
3. 选择实际 COM 口,波特率填 `1500000`,点击 OK。
4. 给开发板上电查看日志。

## 常见问题

- 无输出:检查 TX/RX 是否接反、模块是否为 3.3V、波特率、供电。
- 乱码:确认波特率为 1500000,建议使用 CH340 模块。
- 登录后用户名 `orangepi` / `root`,默认密码 `orangepi`。

更多排查见[常见问题 FAQ](/docs/reference/faq)。
