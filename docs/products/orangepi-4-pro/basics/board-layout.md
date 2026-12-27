---
title: 开发板视图与接口位置
description: Orange Pi 4 Pro 顶层、底层与侧面实拍及接口标注图，以及 PCB 尺寸、定位孔等机械参数，用于安装外壳或固定开发板前确认接口位置。
slug: board-layout
sidebar_position: 3
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 4 Pro 开发板视图与接口位置

本页用于在动手前确认每个接口在开发板上的位置——接错接口（尤其是电源和调试串口）是初学者最常见的硬件损坏原因。以下实拍与标注图取自香橙派官网 Orange Pi 4 Pro 详情页（板卡丝印 V1.3.2，白底高清）。

## 顶层视图

<img src={useBaseUrl('/img/docs/orangepi-4-pro/top-view.webp')} alt="Orange Pi 4 Pro 顶层实拍图" width="720" />

顶层布局概览：

- **左侧**：千兆网口（LAN）、USB 3.0（蓝口）与 3 个 USB 2.0 接口、3Pin 调试串口（丝印 `DEBUG`）；
- **顶部**：3.5mm 耳机输入/输出接口、MIPI DSI 4 Lane 显示 FPC 座、MIPI CSI 摄像头 FPC 座、HDMI 接口、扬声器接口（`SPK`）；
- **右侧**：Type-C 电源接口（5V/3A）、电源按键（`PWR ON`）、RESET 按键（`RST`）、麦克风（`MIC`）、Wi-Fi 6 + 蓝牙 5.4 模块与天线座（`ANT`）；
- **板中**：全志 A733 八核处理器（最高主频 2.0GHz）、LPDDR5 内存、电源管理芯片、128Mb/256Mb SPI Flash、USB 2.0 HUB、千兆网口芯片。

## 底层视图

<img src={useBaseUrl('/img/docs/orangepi-4-pro/bottom-view.webp')} alt="Orange Pi 4 Pro 底层标注图" width="720" />

底层集中了存储与扩展接口：

| 标注 | 位置说明 |
| --- | --- |
| M.2 M-Key 2280 PCIe NVMe SSD 卡槽 | 板子左侧，支持 2280 规格 NVMe SSD，右端由 M.2 2280 固定螺母固定 |
| eMMC/UFS 接口 | 板子中部，用于安装官方 eMMC 模块 |
| TF 卡槽 | 板子左下角，插入 TF 卡启动或存储 |
| Audio CODEC | 音频编解码芯片，位于底层上方 |
| 2pin 电池正负极连接焊点 | 板子上方，可焊接电池给 RTC 供电 |
| MIPI CSI 4 Lane | 板子右下侧摄像头接口 |
| 外形尺寸 | 89mm × 56mm |

四个定位孔直径均为 **3.0mm**。

## 接口详情图

下图是官网接口标注图（顶层视角），标出了各芯片与接口的位置：

<img src={useBaseUrl('/img/docs/orangepi-4-pro/interface-detail.webp')} alt="Orange Pi 4 Pro 接口详情标注图" width="760" />

图中标注：全志 A733 八核处理器、4/6/8/12/16GB LPDDR5、调试串口、40Pin 扩展接口、Wi-Fi 6.0 + 蓝牙 5.4 天线座与模块、BOOT 按键、MIPI DSI 4 Lane、电源管理芯片、128Mb/256Mb SPI Flash、LED 灯、电源按键、麦克风、RESET 按键、Type-C 电源接口（5V/3A）、扬声器接口、HDMI 接口、MIPI CSI 2 Lane、耳机输入/输出、POE 供电口、千兆网口与千兆网口芯片、USB 3.0 接口（上）/ USB 2.0 接口（下）、USB 2.0 HUB、2 个 USB 2.0 接口。

## 侧面接口视图

<img src={useBaseUrl('/img/docs/orangepi-4-pro/side-view.webp')} alt="Orange Pi 4 Pro 侧面接口视图" width="720" />

侧面依次为：千兆网口、USB 3.0 接口（蓝色）、3 个 USB 2.0 接口。

:::note
图中标注的接口/芯片位置以官网标注图与手册 v1.4 配图为准；不同硬件版本的丝印与元件布局可能略有差异，请以手上开发板的实际丝印为准。40Pin 排针的逐引脚定义见 [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio)。
:::

## 机械参数

| 项目 | 数值 |
| --- | --- |
| PCB 尺寸 | 89mm × 56mm |
| 重量 | 58g |
| 定位孔直径 | 3.0mm（共 4 个） |
| M.2 插槽 | M.2 M-KEY 2280（PCIe 3.0 x1） |

:::warning
安装外壳、散热片或螺丝固定时，请使用直径不超过 3.0mm 的螺柱，避免挤压定位孔周边的 PCB 走线。短接或挤压板载元件可能造成不可逆损坏。
:::

确认接口位置后，可以开始[准备需要的配件](/docs/products/orangepi-4-pro/guide/accessories)。
