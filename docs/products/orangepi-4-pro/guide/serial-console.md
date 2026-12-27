---
title: 调试串口的使用方法
description: 通过 3.3V USB 转 TTL 模块连接 Orange Pi 4 Pro 调试串口，在 Ubuntu（putty）和 Windows（MobaXterm）下查看系统启动 Log 的配置方法。
slug: serial-console
sidebar_position: 8
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# 调试串口的使用方法

开发板起不来、HDMI 没有画面时，调试串口是唯一能看到内核启动 Log 的通道。本文说明串口的接线方式，以及 Ubuntu 与 Windows 两端的软件配置。

## 调试串口的连接说明

1. 首先需要准备一个 3.3v 的 USB 转 TTL 模块，然后将 USB 转 TTL 模块的 USB 接口一端插入到电脑的 USB 接口中。
2. 开发板的调试串口引出 GND、TX 和 RX 三个引脚（3Pin 调试串口），位置在 40Pin 排针最右侧（靠近 Wi-Fi 模块一侧）的 3 针排针上，具体引脚顺序见下图：

<img src={useBaseUrl('/img/docs/orangepi-4-pro/serial-pins.jpg')} alt="Orange Pi 4 Pro 调试串口 GND、RXD、TXD 引脚位置" width="640" />

:::warning
开发板调试串口使用的 TTL 电平是 **3.3V**。请确认 USB 转 TTL 模块工作在 3.3V 电平，误接 5V 电平的模块可能损坏开发板。
:::

3. USB 转 TTL 模块 GND、TX 和 RX 引脚需要通过杜邦线连接到开发板的调试串口上：
   - USB 转 TTL 模块的 **GND** 接到开发板的 **GND** 上
   - USB 转 TTL 模块的 **RX** 接到开发板的 **TX** 上
   - USB 转 TTL 模块的 **TX** 接到开发板的 **RX** 上

<img src={useBaseUrl('/img/docs/orangepi-4-pro/usb-ttl-diagram.jpg')} alt="USB 转 TTL 模块连接电脑与 Orange Pi 开发板的接线示意图" width="640" />

:::tip
串口的 TX 和 RX 是需要交叉连接的。如果不想仔细区分 TX 和 RX 的顺序，可以把串口的 TX 和 RX 先随便接上，如果测试串口没有输出再交换下 TX 和 RX 的顺序，这样就总有一种顺序是对的。
:::

:::note
以上图片取自《Orange Pi 4 Pro 用户手册 v1.4》第 2.10.1 节。接线时请以板面丝印（GND / TXD / RXD）和本页图片为准。
:::

## 串口参数

两端软件都使用同一组串口参数：

| 参数 | 取值 |
| --- | --- |
| 波特率（Speed / Baud） | 115200 |
| 流控（Flow control） | None |
| 数据位 / 停止位 / 校验 | 软件默认值（8 / 1 / None） |

## Ubuntu 平台：使用 putty

Linux 下可以使用的串口调试软件有很多，如 putty、minicom 等，下面演示 putty 的使用方法。

1. 首先将 USB 转 TTL 模块插入 Ubuntu 电脑的 USB 接口。如果连接识别正常，在 Ubuntu PC 的 `/dev` 下就可以看到对应的设备节点名，记住这个节点名，后面设置串口软件时会用到：

```bash title="查看串口设备节点"
ls /dev/ttyUSB*
```

```text
/dev/ttyUSB0
```

2. 然后使用下面的命令在 Ubuntu PC 上安装 putty：

```bash title="安装 putty"
sudo apt update
sudo apt install -y putty
```

3. 然后运行 putty，记得加 sudo 权限：

```bash title="以 root 权限启动 putty"
sudo putty
```

4. 执行 putty 命令后会弹出配置界面，首先选择串口的设置界面，然后设置串口的参数：
   - 设置 `Serial line to connect to` 为 `/dev/ttyUSB0`（修改为对应的节点名，一般为 `/dev/ttyUSB0`）
   - 设置 `Speed (baud)` 为 `115200`（串口的波特率）
   - 设置 `Flow control` 为 `None`
5. 在串口的设置界面设置完后，再回到 Session 界面：
   - 首先选择 `Connection type` 为 `Serial`
   - 然后点击 `Open` 按钮连接串口
6. 然后启动开发板，就能从打开的串口终端中看到系统输出的 Log 信息了。

## Windows 平台：使用 MobaXterm

Windows 下可以使用的串口调试软件有很多，如 SecureCRT、MobaXterm 等。下面演示 MobaXterm 的使用方法，这款软件有免费版本，无需购买序列号即可使用。

1. 下载 MobaXterm：
   - 下载网址为 https://mobaxterm.mobatek.net/
   - 进入下载网页后点击 `GET XOBATERM NOW!`
   - 然后选择下载 Home 版本
   - 然后选择 Portable 便携式版本，下载完后无需安装，直接打开就可以使用
2. 下载完后使用解压缩软件解压下载的压缩包，即可得到 MobaXterm 的可执行软件，然后双击打开。
3. 打开软件后，设置串口连接的步骤如下：
   - 打开会话的设置界面
   - 选择串口类型
   - 选择串口的端口号（根据实际的情况选择对应的端口号）。如果看不到端口号，请使用 360 驱动大师扫描安装 USB 转 TTL 串口芯片的驱动
   - 选择串口的波特率为 `115200`
   - 最后点击「OK」按钮完成设置
4. 点击「OK」按钮后会进入串口终端界面，此时启动开发板就能看到串口的输出信息了。

## 常见问题

| 现象 | 处理方式 |
| --- | --- |
| 串口终端一片空白 | 交换 TX 与 RX 的接线顺序；确认波特率是 115200 |
| Windows 设备管理器看不到 COM 口 | 安装 USB 转 TTL 串口芯片驱动（可用 360 驱动大师扫描） |
| Ubuntu 下提示权限不足 | 用 `sudo putty` 启动，或把当前用户加入 `dialout` 组 |
| 输出乱码 | 波特率不是 115200，或流控未设为 None |
