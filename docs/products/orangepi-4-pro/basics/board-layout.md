---
title: 开发板视图与接口位置
description: Orange Pi 4 Pro 顶层视图、底层视图与接口详情图，以及 PCB 尺寸、定位孔等机械参数，用于安装外壳或固定开发板前确认接口位置。
slug: board-layout
sidebar_position: 3
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 4 Pro 开发板视图与接口位置

本页用于在动手前确认每个接口在开发板上的位置——接错接口（尤其是电源和调试串口）是初学者最常见的硬件损坏原因。以下图片均取自《Orange Pi 4 Pro 用户手册 v1.4》第 1.5 节与第 1.6 节。

## 顶层视图

<img src={useBaseUrl('/img/docs/orangepi-4-pro/top-view.jpg')} alt="Orange Pi 4 Pro 顶层视图" width="640" />

顶层集中了主要接口与芯片：左侧为千兆网口、USB 3.0、双层 USB 2.0，顶部为 3.5mm 音频接口、HDMI、Type-C 电源与复位键、MIPI 显示/摄像头 FPC 座、TF 卡槽，右侧为 Wi-Fi/蓝牙模块、40Pin 排针与 3Pin 调试串口，中部为 A733 主控、LPDDR5 内存与 eMMC。

## 底层视图

<img src={useBaseUrl('/img/docs/orangepi-4-pro/bottom-view.jpg')} alt="Orange Pi 4 Pro 底层视图" width="640" />

底层可见 M.2 M-KEY 插槽（NVMe SSD，PCIe 3.0 x1）、SPI Flash、eMMC 模块接口以及音频编解码芯片等元件。四个定位孔直径均为 **3.0mm**。

## 接口详情图

下图是官方手册中的接口标注图，按「顶层视图 / 侧面视图 / 底层视图」标出了主要芯片与接口的位置：

<img src={useBaseUrl('/img/docs/orangepi-4-pro/interface-detail.jpg')} alt="Orange Pi 4 Pro 接口详情标注图" width="700" />

:::note
图中标注的接口/芯片位置以手册版本 v1.4 配图为准；不同硬件版本（如 V1.0 / V1.3.x）的丝印与元件布局可能略有差异，请以手上开发板的实际丝印为准。40Pin 排针的逐引脚定义见 [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio)。
:::

## 机械参数

| 项目 | 数值 |
| --- | --- |
| PCB 尺寸 | 89mm × 56mm |
| 重量 | 58g |
| 定位孔直径 | 3.0mm（共 4 个） |

:::warning
安装外壳、散热片或螺丝固定时，请使用直径不超过 3.0mm 的螺柱，避免挤压定位孔周边的 PCB 走线。短接或挤压板载元件可能造成不可逆损坏。
:::

确认接口位置后，可以开始[准备需要的配件](/docs/products/orangepi-4-pro/guide/accessories)。
