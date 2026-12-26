---
title: 调试串口
description: Orange Pi CM5 调试串口接线、1500000 波特率与电脑端连接方法。
slug: serial-console
sidebar_position: 3
---

# Orange Pi CM5 调试串口

CM5 Base 底板引出 3Pin 调试串口(GND、RX、TX),用于查看启动日志与登录系统。本页按官方用户手册 v1.3 整理。

## 硬件准备

- **3.3V USB 转 TTL 模块**(电平必须是 3.3V)
- 官方手册推荐 **CH340**,不建议使用 CP2102、PL2303 类型模块
- 模块需支持 **1500000** 波特率
- 杜邦线若干

## 接线

| USB 转 TTL 模块 | CM5 Base 调试串口 |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

TX/RX 需交叉连接,GND 对 GND。接线前请断开开发板电源。若没有输出,可交换 TX/RX 再试。

## 波特率

Orange Pi CM5 调试串口波特率为 **1500000**,流控 None。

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

1. 安装 CH340 驱动。
2. 打开 MobaXterm → Session → Serial。
3. 选择实际 COM 口,波特率 `1500000`,点击 OK。
4. 给开发板上电查看启动日志。

## 常见问题

- 无输出:检查 TX/RX 是否接反、模块是否为 3.3V、波特率是否为 1500000。
- 乱码:确认波特率与流控参数正确,检查 GND 是否共地。
- 登录:用户名 `orangepi` / `root`,默认密码 `orangepi`。

更多排查见[快速上手](/docs/products/orangepi-cm5/guide/quick-start)与[常见问题 FAQ](/docs/reference/faq)。
