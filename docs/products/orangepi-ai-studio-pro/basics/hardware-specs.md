---
title: Orange Pi AI Studio Pro 硬件规格
description: Orange Pi AI Studio Pro的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi AI Studio Pro 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| AI 处理器 | **2× Ascend 310P** 处理器（整卡包含 **16 个 DaVinci AI Core + 16 个 CPU 核**） |
| AI 算力 | FP16 半精度：**176 TFLOPS**；INT8 整数精度：**352 TOPS** |
| 内存 | LPDDR4X，容量 **96GB / 192GB**（可选，最大速率 4266Mbps） |
| USB4 接口 | USB4 接口，兼容雷电 4 接口 |
| 存储（板卡自身） | **SPI Flash 32MB ×2**（每颗处理器各配 1×32MB SPI Flash） |
| 按键 | 自锁开关机键 |
| 电源接口 | DC 5.5×2.5mm 圆口，**12V / 20A** |
| 电源适配器 | DC 12V 20A，标准 **240W** |
| LED 灯 | 电源指示灯、状态指示灯、USB4 指示灯（手册规格表） |
| 风扇接口 | **2× 4Pin 12V 风扇接口**，支持 PWM 控制转速 |
| 灯接口 | 幻彩灯接口（官网参数页） |
| 调试串口 | **2× 3Pin 调试串口**（手册硬件规格表） |
| 支持的操作系统 | Ubuntu 22.04.5（内核 Linux 5.15）；Windows（官网参数页标注「即将支持」） |
| 产品尺寸 | 长 207.7mm × 宽 132.6mm × 高 40mm（不含胶垫高 8mm） |

:::warning
**240W 大功率 DC 电源**：AI Studio Pro 配的是 **12V 20A（240W）** 电源适配器，比单芯版 AI Studio（120W）高一倍，两者电源不能混用。
:::

:::note
**Windows 支持状态与单芯版不同**：AI Studio（单芯 8 核版）参数页与手册已列出 Windows 使用说明；而 AI Studio Pro 参数页注明「Ubuntu 22.04.5、内核 linux 5.15，即将支持 Windows」。在官网正式放出 Pro 的 Windows 驱动包之前，请使用 Ubuntu 22.04.5 主机系统。
:::
