---
title: Orange Pi 5 Plus 硬件规格
description: Orange Pi 5 Plus(RK3588)的处理器、内存、存储、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 5 Plus 硬件规格

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | Rockchip RK3588(8nm LP 制程) |
| CPU | 8 核 64 位:4×Cortex-A76(最高 2.4GHz)+ 4×Cortex-A55(1.8GHz) |
| GPU | Arm Mali-G610 MP4,支持 OpenGL ES 1.1/2.0/3.2、OpenCL 2.2、Vulkan 1.2 |
| NPU | 最高 6 TOPS,支持 INT4/INT8/INT16/FP16 |
| 电源管理 | RK806-1 |
| 内存 | 4GB / 8GB / 16GB / 32GB LPDDR4/4X |
| 存储 | QSPI Nor Flash 16MB/32MB;MicroSD 卡槽;eMMC 插座(支持 16/32/64/128/256GB eMMC 模块);M.2 2280 M-KEY(PCIe 3.0 x4,NVMe SSD) |
| 无线扩展 | M.2 E-KEY(2230,PCIe 2.0 x1/PCM/UART/USB 2.0),支持 Wi-Fi 6/BT 模块 |
| USB | USB 3.0 ×2;USB 2.0 ×2;Type-C 接口(其中 1 个为电源口) |
| 视频输出 | 2× HDMI 2.1 输出,最高 8K@60fps;1× Type-C DP 1.4,最高 8K@30fps;1× MIPI DSI 4-Lane,最高 4K@60Hz |
| 视频输入 | 1× HDMI 输入,最高 4K@60fps |
| 摄像头 | 1× MIPI CSI 4-Lane |
| 音频 | ES8388;3.5mm 耳机孔;板载 MIC;扬声器接口;HDMI 2.1 eARC |
| 以太网 | 2× PCIe 2.5G 以太网口(RTL8125BG) |
| 40Pin 扩展口 | 支持 UART、I2C、SPI、CAN、I2S、PDM、AUDDSM、SDIO、PWM、GPIO |
| 按键 | 1×MaskROM、1×Recovery、1×开关机键 |
| 供电 | Type-C 5V@4A |
| 红外 / LED | 1×红外接收器;RGB 三色指示灯(红灯上电常亮,绿灯/蓝灯内核启动后闪烁) |
| 风扇 / RTC | 5V 风扇接口(2Pin 1.25mm);RTC 备用电池接口(2Pin 1.25mm) |
| 调试串口 | 3Pin 调试串口(UART,波特率 1500000) |
| 支持系统 | Orange Pi OS(Droid/Arch/OH)、Ubuntu 20.04/22.04、Debian 11/12、OpenWRT、Android 12 等 |
| 尺寸 / 重量 | 100mm × 75mm / 86.5g |

:::note
**无线连接**:Orange Pi 5 Plus 主板没有板载 Wi-Fi/蓝牙,需要安装 M.2 E-KEY 无线模块或使用 USB 无线网卡。官方 40Pin 中所有 GPIO 均为 3.3V 电平。
:::


:::note
**Orange Pi 5 Plus（32GB）版本**：官网开发板列表中还单列了「Orange Pi 5 Plus（32GB）」版本，配备 **32GB LPDDR4X** 内存，并支持 SSD 及 Wi-Fi 6/BT 模块的 M.2 插槽。选购大内存版本时请注意与 4/8/16GB 版本区分。
:::

:::warning
**供电**:仅支持 Type-C 5V@4A 供电,供电口不支持 PD 协商。请使用足功率的 5V 电源,不要使用高于 5V 的适配器或电脑 USB 口供电,否则可能损坏开发板。
:::

:::warning
**别接错 Type-C 口**:板上有两个外观相同的 Type-C 接口,只有**网口旁边竖着的那个**是电源口;另一个 Type-C 接口没有供电功能,接错会无法开机。
:::

下一步建议查看[快速上手](/docs/products/orangepi-5-plus/guide/quick-start)或[镜像烧录](/docs/products/orangepi-5-plus/guide/flashing)。
