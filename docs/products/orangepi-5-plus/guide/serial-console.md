---
title: 调试串口
description: Orange Pi 5 Plus 调试串口接线、波特率与电脑端连接方法。
slug: serial-console
sidebar_position: 5
---

# Orange Pi 5 Plus 调试串口

调试串口用于查看启动日志和登录系统,是排查「上电无显示」「反复重启」最有效的手段。本页按官方用户手册(v1.5)整理。

## 硬件准备

- **3.3V USB 转 TTL 模块**(电平必须是 3.3V,不能使用 5V 模块)
- 官方手册建议使用 **CH340** 芯片,不要使用 CP2102、PL2303 类型
- 模块必须支持 **1500000** 波特率
- 杜邦线若干

## 接线

| USB 转 TTL 模块 | 开发板调试串口 |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

即 **TX/RX 交叉连接**,GND 对 GND。接错 TX/RX 通常只是没有输出,可交换后重试。

## 波特率

| 型号 | 波特率 |
| --- | --- |
| Orange Pi 5 Plus / 5 / 3B | 1500000 |
| Orange Pi Zero 3 | 115200 |

## Ubuntu 电脑(PuTTY)

1. 插入 USB 转 TTL 模块,确认设备节点:

```bash
ls /dev/ttyUSB*
```

2. 安装并运行 PuTTY:

```bash
sudo apt update
sudo apt install -y putty
sudo putty
```

3. 在 Serial 页面设置:
   - Serial line to connect to:`/dev/ttyUSB0`(按实际节点修改)
   - Speed(baud):`1500000`
   - Flow control:`None`
4. 回到 Session 页面,Connection type 选择 `Serial`,点击 Open。
5. 给开发板上电,即可看到启动日志。

## Windows 电脑(MobaXterm)

1. 安装 USB 转 TTL 模块的驱动(看不到 COM 口时先安装对应芯片驱动)。
2. 打开 MobaXterm → Session → Serial。
3. 选择实际 COM 口,波特率设为 `1500000`,点击 OK。
4. 给开发板上电,即可看到串口输出。

## 常见问题

- **没有输出**:检查 TX/RX 是否接反、模块是否为 3.3V、波特率是否为 1500000、开发板是否供电正常。
- **乱码**:确认串口软件波特率与 1500000 一致;部分非 CH340 模块在该波特率下可能不稳定,建议换 CH340。
- **登录**:看到 `orangepi login:` 后,用户名 `orangepi`(或 `root`),密码 `orangepi`。

更多排查见[常见问题 FAQ](/docs/reference/faq)。
