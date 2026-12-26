---
title: Orange Pi O1 硬件规格
description: Orange Pi O1的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi O1 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| SoC | 算能 SOPHGO BM1688 |
| CPU | 主处理器：8 核 ARM Cortex-A53 @ 1650MHz；协处理器：RISC-V C906 @ 1200MHz |
| TPU | 内建 SOPHGO 神经网络加速引擎 TPU，算力 **16 TOPS @ INT8** |
| 视频解码 | H.264 和 H.265：16 路 1080P @ 30fps |
| 视频编码 | H.264 和 H.265：10 路 1080P @ 30fps |
| JPEG 编解码 | JPEG 解码 480 张/秒 @1080P；编码 480 张/秒 @1080P |
| 内存 | LPDDR4 / LPDDR4X：8GB / 16GB 可选 |
| 存储 | eMMC module（可选 16/32/64/128GB）与 SPI Flash（128Mb / 256Mb 可选）**二选一**；M.2 M-KEY 插槽（支持 PCIe 3.0 NVMe SSD）；SATA 插槽（SATA 3.0 SSD）；uSD（TF）卡槽（最大支持 128GB） |
| Wi-Fi + 蓝牙 | Wi-Fi 6E + BT 5.3、BLE 二合一模块 |
| 4G / 5G 模块扩展 | **M.2 B-KEY Socket** |
| 以太网 | 2× 10/100/1000Mbps 千兆以太网（PHY 芯片 YT8531C） |
| 显示 | 1× HDMI TX 2.0（最高 4Kp60 输出）；1× 4 通道 MIPI DSI（FPC 连接器） |
| 摄像头 | 2× 4 通道 MIPI CSI 摄像头接口 |
| USB | USB 3.0 HOST ×2；USB 2.0 HOST ×2 |
| 音频 | 3.5mm 耳机孔（音频输入/输出）；2Pin 立式接线座喇叭输出；驻极咪头音频输入 |
| 按键 | 开关机键 ×1、RESET 键 ×1 |
| 风扇接口 | 4Pin **DC12V** 风扇接口 |
| RTC | 2Pin 备用电池接口 |
| 26Pin 扩展口 | GPIO、UART、I2C、SPI、PWM |
| 电源 | Type-C **20V / 3.25A** |
| 尺寸 / 重量 | 90mm × 70mm / 76g |

:::warning
**电源为 20V/3.25A（65W 级）**：Orange Pi O1 的 Type-C 电源要求 **20V 3.25A** 输入，不能用普通 5V 电源供电。板载风扇口也是 **DC12V** 规格。
:::

:::note
**eMMC 与 SPI Flash 二选一**：参数表明确标注板载 eMMC 模块位与 SPI Flash 为二选一关系（且 eMMC 可选、SPI Flash 可选）。扩展大容量存储建议使用 M.2 NVMe 或 SATA 硬盘。另注意扩展排针为 **26Pin**，不要套用 40Pin 定义。
:::
