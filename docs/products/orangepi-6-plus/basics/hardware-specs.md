---
title: Orange Pi 6 Plus 硬件规格
description: Orange Pi 6 Plus的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 6 Plus 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 12 核 64 位处理器（此芯 CD8180 / CD8160 平台） |
| NPU | 28.8 TOPS |
| GPU | 集成图形处理器，支持 8K 视频解码与硬件光线追踪 |
| 综合 AI 算力 | 45 TOPS（CPU + NPU + GPU） |
| 内存 RAM | LPDDR5：128-bit X32，16GB / 32GB / 64GB |
| 储存扩展 | SPI Flash 64Mbit；2× NVME SSD（PCIe 4-Lane，M.2 KEY-M 2280）；TF 卡插槽 |
| Wi-Fi 模块 | M.2 KEY-E 座子（模块需自配） |
| PCIE 以太网 | **5G 以太网 ×2** |
| USB | USB 3.0 HOST ×2；USB 2.0 ×2；预留 USB 2.0 9Pin 座子；USB 全功能 Type-C 3.0 HOST ×2 |
| 摄像头接口 | 2× 4-Lane MIPI CSI 摄像头接口 |
| 显示接口 | 1× DP 1.4（4K@120Hz）；2× Type-C DP；1× HDMI 2.0（4K@60Hz，PS185 转换芯片）；1× eDP（4K@60Hz） |
| 音频 | 3.5mm 耳机孔（音频输入/输出）；喇叭 ×2；模拟 MIC ×1 |
| TYPE-C 口电源 | Type-C PD 20V IN ×2，标准 100W |
| 40Pin 拓展接口 | GPIO、UART、I2C、SPI、PWM |
| 指示灯 | 开机指示灯、系统指示灯、电池充电指示灯 |
| 按键 | 1× 电源按键、1× BOOT 按键、1× RESET 按键 |
| 风扇接口 | 1× 风扇接口（PWM 控制） |
| 预留接口 | 板对板电池接口；2Pin RTC 接口 |
| 电源适配器 | Type-C PD 20V IN，标准 **100W** |
| 操作系统 | OpenHarmony、Debian、Ubuntu、Android、Windows、ROS2 |
| 外观尺寸 / 重量 | 115mm × 100mm / 132g |

:::warning
**100W PD 20V 供电**：官方标配 Type-C PD 20V 电源（标准 100W）。高负载（CPU+GPU+NPU 同时工作并挂双 NVMe）时功耗较高，请勿用低功率 PD 头代替。
:::

:::note
**与 Orange Pi 6 的核心区别**：6 Plus 内存容量最高 **64GB**（6 为 24GB）、以太网升级到**双 5G**（6 为双 2.5G）、尺寸为 **115×100mm**（6 为 90×90mm），并增加了电池充电管理接口。两者外壳与散热孔位不通用。
:::
