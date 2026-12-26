---
title: Orange Pi RV 硬件规格
description: Orange Pi RV的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi RV 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 昉·惊鸿 7110（JH7110，四核 RISC-V） |
| GPU | 集成图形处理器（官方参数表标注 RISC-V 架构平台） |
| 内存 | 2GB / 4GB / 8GB LPDDR4，2800MT/s 单通道（B200 球封装） |
| 存储 | M.2 NGFF PCIe 插槽 ×1（2280）；TF 卡槽 ×1（SDIO 信号，最大支持 1TB） |
| Wi-Fi + 蓝牙 | Wi-Fi 5.0 + BT 5.0，SDIO 2.0 接口，模组型号 AP6256 |
| 以太网 | 10/100/1000Mbps ×1，PHY 芯片 YT8531C |
| USB | USB 3.0 ×4（通过 PCIe 转 USB 3.0 HUB 扩展） |
| 摄像头 | 2-Lane CSI ×1（双排 30Pin 连接器） |
| 视频输出 | HDMI Type-A 2.0 ×1（最高 4K@30fps）；2-Lane DSI ×1（双排 30Pin 连接器） |
| 音频 | 3.5mm 四节耳机座子，仅左右声道输出，无 MIC |
| 40Pin 扩展口 | UART 串口、I2C、3.3V/5V 供电及 GPIO |
| 按键 | 开机电源灯；侧按键电源键（板边）、卧式复位键（板内）、卧式烧录 flash 按键（板内，flash 损坏时从 USB 烧录） |
| 指示灯 | 开机电源红灯 + 系统绿灯（详见供电与 LED 页） |
| 供电 | Type-C 接口，额定 **5V 4A** |
| 操作系统 | Linux（官方手册针对 Debian 桌面系统说明） |
| 尺寸 / 重量 | 89mm × 56mm（板厚 1.6mm）/ 54g |

:::warning
**接通电源不会自动开机**：官方手册明确说明，RV 接通电源后不会自动启动，**需要长按电源键开机**。电源键旁红灯常亮表示已接通电源，绿灯闪烁才表示系统正在启动或运行。
:::

:::note
**音频无麦克风**：3.5mm 音频口仅输出左右声道音频，不采集麦克风输入。摄像头/屏幕排线为 30Pin 间距规格，接线前请断电。
:::
