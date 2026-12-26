---
title: Orange Pi RK3399 硬件规格
description: Orange Pi RK3399的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi RK3399 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi RK3399 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | Rockchip RK3399 (28 纳米 HKMG 制程） |
| 处理器 | 6 核 ARM® 64 位处理器，主频高达 2.0GHz; 双核 Cortex-A72(大核)+四核 Cortex-A53(小核) |
| 图形处理器 | ARM Mali-T860 MP4 四核 GPU; 支持 OpenGL ES1.1/2.0/3.0/3.1, OpenVG1.1, OpenCL, DX11; 支持 AFBC（帧缓冲压缩） |
| 视频处理器 | 支持4K VP9 and 4K 10bits H265/H264 视频解码，高达 60fps 1080P 多格式视频解码; (WMV, MPEG-1/2/4, VP8) 1080P 视频编码，支持 H.264，VP8 格式; 视频后期处理器：反交错、去噪、边缘/细节/色彩优化 |
| 电源管理 | RK808 PMU 芯片; BQ25700 Charger IC 充电管理 IC; CW2015 Fuel Gas 电量计 |
| 内存 | 2GB DDR3 |
| 存储器 | 16GB 高速 eMMC; MicroSD (TF)卡槽; miniPCIe 接口（兼容 USB2.0 以及 mSATA 硬盘）; mSATA 接口 |
| 无线网络 | 板载 WiFi 模块（AP6356S）：; 2.4GHz/5GHz 双频 WiFi，支持 802.11a/b/g/n/ac 协议，2x2 MIMO 技术Bluetooth 4.1（支持 BLE） |
| 以太网 | 10/100/1000Mbps 以太网 ( Realtek RTL8211E ) |
| 显示 | 1 x HDMI 2.0 ( Type-A ), 支持 4K@60 帧输出1 x; DP 1.2 (DisplayPort) , 支持 4K@60 帧输出2 x; MIPI , 支持双通道 2560x1600@60 帧输出; 1 x eDP 1.3 ( 4 lanes with 10.8Gbps ); 1 x HDMI IN 功能 |
| 音频 | 1 x HDMI 或 1 x DP ( DispalyPort ) , 音频输出; 1 x 耳麦 , 用于音频输入输出; 1 x SPDIF 数字音频接口，用于音频输出; 1 x 麦克风，板载音频输入; 1 x I2S , 支持8通道; 1 x MIC 阵列接口 |
| 摄像头 | 2 x MIPI-CSI 摄像头接口 ( 每个接口最高支持 13Mpixel); 支持 USB Camera |
| 传感器 | 1 x 陀螺仪+重力加速度计，1 x 陀螺仪，1 x 霍尔元件，1 x 光传感器，1 x 电子罗盘 |
| PCIe | 1 x mini PCIe，支持 LTE，兼容 USB 用于拓展 TF Card，兼容 mSATA 用于拓展 SATA 硬盘或者 SSD |
| SIM | 1 x SIM 卡座，用于配合 miniPCIe 扩展的 LTE 模块 |
| USB | 4 x USB2.0 HOST，1 x USB3.0 Type-C |
| 红外 | 1 x 红外接收头，支持红外遥控功能 |
| LED | 2 x 电源状态LED （红色和绿色）; 1 x mSATA 电源状态LED（绿色） |
| 按键 | 1 x 复位键，1 x 电源键，1 x 升级键，1 x 菜单键，1 x 返回键，1 x 音量+，1 x 音量- |
| 调试串口 | 1 x 调试串口，用于开发调试 |
| 预留接口 | 40pin 2.54mm 排针（4 x I2C 、1 x SPI、2 x UART、5 x GPIO（在全功能实现后还有 5 个 Gpio 富余）） |
| 供电座 | DC12V - 2A 两pin 插座; DC5V - 2A 两pin 插座 |
| 电源 | DC 12V 2A 供电; TypeC 供电; Battery 供电 |
| 支持的操作系统 | Android 6.0、Android8.1、Debian、Ubuntu |
| 编程语言支持 | C、C++、Kotlin、Java、Shell、Pyhon 等 |
| 产品尺寸 | 129 mm × 99 mm |
| 重量 | 99g |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi RK3399](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_RK3399)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-rk3399/guide/quick-start)或[Orange Pi RK3399 概览](/docs/products/orangepi-rk3399/basics/overview)。
