---
title: Orange Pi 6 硬件规格
description: Orange Pi 6的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 6 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 此芯 CD8180 / P1 平台，12 核 64 位处理器 |
| NPU | 28.8 TOPS |
| GPU | 集成图形处理器，支持 8K 视频解码与硬件光线追踪 |
| 综合 AI 算力 | 45 TOPS（CPU + NPU + GPU） |
| 内存 RAM | LPDDR5，128-bit，8GB / 16GB / 24GB（速率最高 6400MT/s） |
| 存储扩展 | SPI Flash 64Mbit；2× NVMe SSD（PCIe 4.0 x4，M.2 KEY-M 2280）；TF 卡插槽 |
| Wi-Fi / 蓝牙 | M.2 KEY-E 座子（需自配无线模块；产品宣传页无线规格为 Wi-Fi 6 + BT 5.4） |
| 以太网 | 2.5G 以太网 ×2 |
| USB | USB 3.0 ×2、USB 2.0 ×2；全功能 Type-C 3.0 ×2；预留 USB 2.0 9Pin 座子 |
| 显示接口 | 1× DP 1.4（4K@120Hz）；2× Type-C DP；1× HDMI 2.0（4K@60Hz，转换芯片 PS185）；1× eDP（4K@60Hz） |
| 摄像头 | 2× 4-Lane MIPI CSI 摄像头接口 |
| 音频 | 3.5mm 耳机孔（音频输入/输出）；双喇叭接口；模拟麦克风 ×1 |
| 电源 | **Type-C PD 20V IN**（两个接口），兼容 65W / 100W 电源 |
| 40Pin 扩展口 | GPIO、UART、I2C、SPI、PWM |
| 指示灯 | 上电指示灯、系统指示灯 |
| 按键 | 电源键、复位键、BOOT 键 |
| 风扇 / 预留接口 | 1× PWM 调速风扇接口；预留 RTC 接口、UART 调试串口 |
| 支持的操作系统 | OpenHarmony、Debian、Ubuntu、Android、Windows、ROS2 |
| 外观尺寸 / 重量 | 90mm × 90mm / 106g |

:::warning
**供电为 PD 20V（65W/100W）**：Orange Pi 6 使用 Type-C PD 20V 输入，兼容 65W / 100W 电源。不要按普通 5V 开发板的方式用 5V 充电头供电；接入前确认适配器支持 PD 20V 档位。
:::

:::note
**Wi-Fi/蓝牙需自配模块**：板载提供的是 **M.2 KEY-E** 座子而非直接焊死的无线芯片。要启用无线功能需自购兼容的 M.2 KEY-E Wi-Fi 模块及天线；宣传页的 Wi-Fi 6 + BT 5.4 指搭配相应模块的能力。
:::
