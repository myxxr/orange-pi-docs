---
title: Orange Pi 5B 硬件规格
description: Orange Pi 5B的处理器、内存、存储、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi 5B 硬件规格

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | Rockchip RK3588S(8nm LP 制程) |
| CPU | 8 核 64 位:4×Cortex-A76(2.4GHz)+ 4×Cortex-A55(1.8GHz) |
| GPU | Arm Mali-G610,内置 3D/2D 引擎,兼容 OpenGL ES1.1/2.0/3.2、OpenCL 2.2、Vulkan 1.2 |
| NPU | 最高 6 TOPS,支持 INT4/INT8/INT16 |
| 电源管理 | RK806-1 |
| 内存 | 4GB / 8GB / 16GB LPDDR4/4X(另有 32GB 版本) |
| 存储 | 板载 eMMC 32/64/128/256GB;MicroSD(TF)卡槽 |
| USB | USB 3.0 ×1;USB 2.0 ×2;Type-C(USB3.1)×1 |
| 视频输出 | HDMI 2.1,最高 8K@60Hz;DP 1.4(与 Type-C 复用,最高 8K@30Hz);2× MIPI D-PHY TX 4-Lane(最高 4K@60Hz) |
| 摄像头 | MIPI CSI 4-Lane;2× MIPI D-PHY RX 4-Lane |
| 音频 | ES8388;3.5mm 耳机孔音频输入/输出;板载 MIC;HDMI 2.1 eARC |
| 以太网 | 10/100/1000Mbps |
| 无线 | 板载 Wi-Fi 6 + BT 5.3(2T2R,2.4GHz/5GHz,BLE;WiFi PCIe,BT UART/PCM) |
| 扩展口 | 26Pin 双排 2.54mm,支持 DC 5V/3.3V 输出;可配置 UART、PWM、I2C、SPI、CAN、GPIO |
| 按键 | 1×MaskROM、1×RECOVERY、1×开关机键 |
| 供电 | Type-C 5V@4A |
| LED | 电源指示灯红灯、状态指示灯绿灯(红灯上电常亮,绿灯内核启动后闪烁) |
| 调试串口 | 3Pin 调试串口(UART,波特率 1500000) |
| 支持系统 | Orange Pi OS(Droid/Arch/OH)、Debian 11、Ubuntu 20.04/22.04、Android 12 |
| 尺寸 / 重量 | 62mm × 100mm / 52g |

:::note
**无线连接**:板载 Wi-Fi 6 + BT 5.3,无需额外模块。
:::


:::note
**Orange Pi 5B（32GB）版本**：官网开发板列表中另列有「Orange Pi 5B（32GB）」版本，配备 **32GB LPDDR4X** 内存，保留板载 Wi-Fi 6 + BT 5.3 与板载 eMMC 配置。
:::

:::warning
**供电**:仅支持 Type-C 5V@4A 供电,供电口不支持 PD 协商;不要使用高于 5V 的适配器或电脑 USB 口供电。
:::

下一步建议查看[快速上手](/docs/products/orangepi-5b/guide/quick-start)或[镜像烧录](/docs/products/orangepi-5b/guide/flashing)。
