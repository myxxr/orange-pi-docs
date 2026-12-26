---
title: 调试串口
description: RV 3Pin 调试串口接线、115200 波特率与启动日志查看。
slug: serial-console
sidebar_position: 3
---

# 调试串口

RV 提供 **3Pin 调试串口**，波特率为 **115200**。由于 RV 需要手动按键开机、依赖 SPI Flash U-Boot，排查启动故障时串口日志非常必要。

## 接线

使用 **3.3V** USB 转 TTL 模块与三根杜邦线（位置请按官方手册调试串口引脚图或板边丝印）：

| USB 转 TTL 模块 | RV 调试串口 |
| --- | --- |
| GND | GND |
| RX | TX |
| TX | RX |

无输出时可交换 TX/RX 线序再试。

## 参数设置

- 波特率：**115200**
- 数据位 8、停止位 1、无校验、**流控 None**

## Ubuntu PC 使用 PuTTY

```bash
ls /dev/ttyUSB*
sudo apt update && sudo apt install -y putty
sudo putty
```

Serial line 填 `/dev/ttyUSB0`（按实际节点修改），Speed 填 `115200`，Flow control 选 `None`，点击 Open。

## Windows 使用 MobaXterm

打开 MobaXterm → Session → Serial，选择对应 COM 口，波特率设为 `115200`，点击 OK。

接好串口后，**长按电源键开机**，观察是否输出 U-Boot（JH7110 SPL / VisionFive2 引导信息）以及内核挂载日志。若串口完全无输出，可尝试按住 Boot 键再长按电源键检查是否进入了串口烧录模式（参见[镜像烧录与 SPI Flash](/docs/products/orangepi-rv/guide/flashing)）。
