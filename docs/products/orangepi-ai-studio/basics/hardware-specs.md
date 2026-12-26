---
title: Orange Pi AI Studio 硬件规格
description: Orange Pi AI Studio的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi AI Studio 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| AI 处理器 | 1× Ascend 310P 处理器（整卡包含 **8 个 DaVinci AI Core + 8 个 CPU 核**） |
| AI 算力 | FP16 半精度：**88 TFLOPS**；INT8 整数精度：**176 TOPS** |
| 内存 | LPDDR4X，容量 **48GB / 96GB**（可选，最大速率 4266Mbps） |
| USB4 接口 | USB4 接口，兼容雷电 4 接口（最大传输速率 40Gbps，需 PCIe 隧道支持） |
| 存储（板卡自身） | **SPI Flash 32MB ×1**（无板载系统存储硬盘；Ubuntu 系统安装在主机 PC 的 NVMe SSD 上） |
| 按键 | 自锁开关机键 |
| 电源接口 | DC 5.5×2.5mm 圆口，**12V / 10A** |
| 电源适配器 | DC 12V 10A，标准 **120W** |
| LED 灯 | **3 个 LED**：1 个电源指示灯、1 个状态指示灯、1 个 USB4 指示灯 |
| 风扇接口 | 4Pin 12V 风扇接口 ×1，支持 **PWM** 控制转速 |
| 调试串口 | **3Pin** 调试串口（板载 3pin 调试排针） |
| 支持的主机系统 | Ubuntu 22.04.5（内核 Linux 5.15）、Windows（官方参数页） |
| 产品尺寸 | 长 132.6mm × 宽 110.9mm × 高 39mm（不含脚垫高 8mm） |

:::danger
**必须接电脑使用，不能独立运行**：官方手册 2.1 节明确说明「OPi AI Studio 只能通过 USB4 接口接到电脑使用」。板子自身仅有 32MB SPI Flash，没有运行操作系统的硬盘。官方 Ubuntu 22.04 镜像是装在**主机电脑 NVMe SSD** 上的 x86-64 系统。
:::

:::warning
**数据线必须是 USB4 规格**：普通 Type-C（USB 3.x）数据线**无法使用**！必须准备支持 40Gbps 的 USB4 数据线，且电脑端口必须是支持 **PCIe 隧道**的 USB4 或雷电 4 接口（普通 USB-C 口或多数雷电 3 口不行）。
:::
