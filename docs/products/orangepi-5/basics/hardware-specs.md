---
title: Orange Pi 5 硬件规格
description: Orange Pi 5(RK3588S)的处理器、内存、存储、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 5 硬件规格

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | Rockchip RK3588S(8nm LP 制程) |
| CPU | 8 核 64 位:4×Cortex-A76(最高 2.4GHz)+ 4×Cortex-A55(1.8GHz) |
| GPU | Arm Mali-G610 MP4,支持 OpenGL ES 1.1/2.0/3.2、OpenCL 2.2、Vulkan 1.2 |
| NPU | 最高 6 TOPS,支持 INT4/INT8/INT16 |
| 电源管理 | RK806-1 |
| 内存 | 4GB / 8GB / 16GB / 32GB LPDDR4/4x |
| 存储 | 16MB QSPI Nor Flash;MicroSD(TF)卡槽;M.2 M-KEY(PCIe 2.0 x1,NVMe SSD) |
| USB | USB 3.0 ×1;USB 2.0 ×2;Type-C(USB 3.1)×1 |
| 视频输出 | HDMI 2.1 最高 8K@60Hz;DP 1.4(与 Type-C 复用,最高 8K@30Hz);2× MIPI D-PHY TX 4-Lane(最高 4K@60Hz) |
| 摄像头 | MIPI CSI 4-Lane;2× MIPI D-PHY RX 4-Lane |
| 音频 | ES8388;3.5mm 耳机孔输入/输出;板载 MIC;HDMI 2.1 eARC |
| 以太网 | 10/100/1000Mbps |
| 扩展口 | 26Pin 排针,支持 UART、PWM、I2C、SPI、CAN、GPIO |
| 按键 | 1×MaskROM、1×Recovery、1×开关机键 |
| 供电 | Type-C 5V@4A |
| 指示灯 | 电源红灯(上电常亮,硬件控制)、状态绿灯(内核启动后闪烁) |
| 风扇 | 5V 风扇接口 |
| 调试串口 | 3Pin 调试串口(UART,波特率 1500000) |
| 支持系统 | Orange Pi OS(Droid/Arch/OH)、Ubuntu、Debian、Android 12 |
| 尺寸 / 重量 | 100mm × 62mm / 46g |

:::note
**无线连接**:Orange Pi 5 无板载 Wi-Fi/蓝牙,需要外接官方支持的无线模块。不要按其他型号的网卡配置直接操作。
:::


:::note
**Orange Pi 5（32GB）版本**：官网开发板列表中另列有「Orange Pi 5（32GB）」版本，内存标注为 **32GB LPDDR4X**。除内存容量外，接口布局与普通版 Orange Pi 5 相同（26Pin、无板载 Wi-Fi）。
:::

:::warning
**别接错 Type-C 口**:板上有两个外观相同的 Type-C 接口,只有**右边那个**是电源口,中间那个 Type-C 接口没有供电功能,接错会无法开机。
:::

:::warning
**供电**:只能使用 5V Type-C 电源(官方推荐 5V@4A),且 Type-C 供电口不支持 PD 协商。电压高于 5V 会烧坏开发板,不要用电脑 USB 口供电。
:::

下一步建议查看[快速上手](/docs/products/orangepi-5/guide/quick-start)或[镜像烧录](/docs/products/orangepi-5/guide/flashing)。
