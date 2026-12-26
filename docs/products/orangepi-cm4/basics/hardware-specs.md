---
title: Orange Pi CM4 硬件规格
description: Orange Pi CM4的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi CM4 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi CM4 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| 主控芯片 | Rockchip RK3566 |
| CPU | 四核 64 位 Cortex-A55 处理器，22nm 先进工艺，主频最高 1.8GHz |
| GPU | ARM Mali G52 2EE图形处理器; 支持OpenGL ES 1.1/2.0/3.2，OpenCL 2.0，Vulkan 1.1; 内嵌高性能2D加速硬件 |
| NPU | 集成 RKNN NPU AI 加速器，0.8Tops@INT8 性能; 支持 Caffe/TensorFlow/TFLite/ONNX/PyTorch/Keras/Darknet 架构模型一键转换 |
| VPU | 4K@60fps H.265/H.264/VP9 视频解码; 1080P@60fps H.265/H.264 视频编码 |
| PMU | Rockchip RK809-5 |
| 内存 | 2GB/4GB/8GB （LPDDR4/4x） |
| 存储 | 板载eMMC:16GB/32GB/64GB/128GB; SPI Flash：默认空贴 |
| Wi-Fi+蓝牙 | Wi-Fi 5+BT 5.0，BLE（AP6256） |
| 以太网收发器 | 10/100/1000Mbps以太网（板载PHY芯片：YT8531C） |
| 核心板接口 | 2 x 100PIN ，1 x 24PIN，包含以下信号：; 10/100/1000Mbps以太网MDI信号; 1x HDMI 2.0 接口，高达4K@60fps; 1x 4-lane MIPI DSI显示接口; 1x 4-lane MIPI CSI摄像头接口; eDP; SATA3 或 PCIe; 1 x USB3.0; 3 x USB2.0; RESET、MASKROM、RECOVERY; 耳机接口音频输入输出信号; DC 5V输入电源，DC3.3V和1.8V输出电源 |
| 支持的操作系统 | Android11、Ubuntu 22.04、Ubuntu20.04、Debian11、Debian12、开源鸿蒙4.0 Beta1、Orange Pi OS（Arch）、基于开源鸿蒙的Orange Pi OS（OH）等操作系统。 |
| PCB尺寸 | 55x40mm |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi CM4](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_CM4)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-cm4/guide/quick-start)或[Orange Pi CM4 概览](/docs/products/orangepi-cm4/basics/overview)。
