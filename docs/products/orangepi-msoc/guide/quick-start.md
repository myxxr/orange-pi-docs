---
title: 快速上手
description: MSOC 与 Kunpeng Pro v1.2 的安装、版本确认与首次上电检查。
slug: quick-start
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# 快速上手

Orange Pi MSOC 是一块插接在 Kunpeng Pro 背插/扩展 M.2 位置的 FPGA 子卡，首次使用请先把「主板版本确认」和「机械安装」两步做对。

## 确认你的 Kunpeng Pro 是 v1.2

在安装 MSOC 之前，先确认 Kunpeng Pro 硬件版本：
1. **查看丝印**：查看开发板上的版本号丝印是否为 `v1.2`。
2. **看 USB 胶芯颜色**：若下方 USB 接口的塑料胶芯为**白色**，则为 v1.2；若为**蓝色**，则不是 v1.2（不具备 MSOC 所需 M.2 JTAG/UART 支持）。

## 准备物品

| 物品 | 说明 |
| --- | --- |
| Orange Pi Kunpeng Pro **v1.2** | 提供 M.2 插槽、3.3V 电源、USB-JTAG 与 USB-UART 通道 |
| Orange Pi MSOC FPGA 子卡 | 43×84.5mm M.2 金手指接口子卡 |
| Kunpeng Pro 系统镜像 | 推荐 `Kunpeng-Develop-openEuler-22.03-LTS-SP4-20241022-1438.img.xz` **或更新版本**（已预装 Gowin IDE） |
| Kunpeng Pro 供电 | 20V PD 65W Type-C 电源（给 Kunpeng Pro 供电，MSOC 从 Kunpeng Pro 取电） |

## MSOC 硬件资源速览

下图是 MSOC 官方接口详情标注图，标出了各个按键、数码管与开关的位置：

<img src={useBaseUrl('/img/docs/msoc/interface-label.png')} alt="Orange Pi MSOC 接口详情标注图" width="680" />

## 安装步骤（务必断电操作）

1. **拔掉 Kunpeng Pro 的 Type-C 电源线**，确保整机完全断电。
2. 按官方手册 2.1 节「OPi MSOC 安装在 OPi Kunpeng Pro 开发板上的方法」插图所示，将 MSOC 的 M.2 金手指对准 Kunpeng Pro 的 M.2 插槽斜向插入，再用固定螺丝将另一端压紧固定。
3. 检查是否安装牢固、无歪斜，然后连接好 Kunpeng Pro 的 HDMI 显示器、键盘鼠标并接入电源开机。

## 开机后在 openEuler 中确认连接

进入 Kunpeng Pro 的 openEuler 桌面系统后，打开终端执行 `lsusb`：

```bash title="查看 M.2 内集成的 FT2232 USB 转串口/JTAG 芯片"
lsusb
```

正常安装后，应能看到类似如下的 FT2232 双通道 USB 设备（FT2232 的一个通道用于 JTAG 下载器，另一个通道用于 UART 串口）：

```text
Bus 005 Device 007: ID 0403:6010 Future Technology Devices International, Ltd FT2232C/D/H Dual UART/FIFO IC
```

能看到 `FT2232` 设备，说明 Kunpeng Pro 与 MSOC 之间的 USB 通信硬件链路已经通了，接下来可以打开 Gowin IDE 开始 FPGA 开发。
