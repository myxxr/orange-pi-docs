---
title: 调试串口
description: Orange Pi 3 Plus 调试串口接线与电脑端连接方法。
slug: serial-console
sidebar_position: 5
---

# Orange Pi 3 Plus 调试串口

调试串口用于查看启动日志和登录系统,是排查「上电无显示」「反复重启」最有效的手段。

## 硬件准备

- **3.3V USB 转 TTL 模块**
- 杜邦线若干

:::warning
开发板调试串口为 3.3V 电平,请确认 USB 转 TTL 模块工作在 3.3V,不要使用 5V 电平模块。
:::

## 接线

| USB 转 TTL 模块 | 开发板调试串口 |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

TX/RX 交叉连接,GND 对 GND。如果无输出,可交换 TX/RX 再试一次。

## 串口参数

Orange Pi 3 Plus 的调试串口波特率与引脚定义**请以官方用户手册为准**(当前资料库未收录其手册 PDF,本页不写未经核实的数值)。软件侧通用参数为:

| 参数 | 取值 |
| --- | --- |
| 流控(Flow control) | None |
| 数据位 / 停止位 / 校验 | 8 / 1 / None |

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
- Speed(baud):按官方手册确认的波特率填写
- Flow control:`None`

回到 Session 页面,Connection type 选择 `Serial`,点击 Open,再给开发板上电即可看到日志。

## Windows 电脑(MobaXterm)

1. 安装 USB 转 TTL 模块的驱动。
2. 打开 MobaXterm → Session → Serial。
3. 选择实际 COM 口,波特率按官方手册填写,点击 OK。
4. 给开发板上电查看日志。

## 常见问题

- 无输出:检查 TX/RX 是否接反、模块是否为 3.3V、波特率是否与手册一致、供电是否正常。
- 乱码:波特率不匹配;请对照官方用户手册调整。
- 登录:用户名 `orangepi` / `root`,默认密码 `orangepi`。

更多排查见[常见问题 FAQ](/docs/reference/faq)。
