---
title: 快速上手
description: AI Studio Pro 双芯加速卡的配件、240W 电源与 USB4 连接启动流程。
slug: quick-start
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# 快速上手

Orange Pi AI Studio Pro 内部封装了两颗 Ascend 310P 处理器，整机尺寸、供电功率和散热配置都比单芯版 AI Studio 更大，但基本连接逻辑相同：通过 USB4 数据线作为电脑的外接算力卡。

## 准备配件

| 配件 | 规格要求 |
| --- | --- |
| 电源适配器 | **DC 12V 20A（标准 240W）**，圆口规格 **5.5×2.5mm** |
| USB4 数据线 | **USB4（40Gbps）** 数据线或雷电 4 线材（**不可用普通 USB3.x Type-C 线**） |
| 主机电脑 | 带 **USB4 或雷电 4**（支持 PCIe 隧道）接口的 **x86_64** 电脑 |
| 主机系统 | 推荐 **Ubuntu 22.04.5**（Linux 5.15 内核）；Windows 支持以官网后续驱动发布为准 |

## 开箱后接口认识

参考下方的多角度产品端口图（展示正面 USB4 / DC 电源与侧面双散热风扇布局）：

<img src={useBaseUrl('/img/docs/ai-studio/pro-ports.png')} alt="Orange Pi AI Studio Pro 多角度端口视图" width="620" />

正面/侧面接口组成：
- **1× Type-C USB4**（数据传输与 PCIe 隧道）
- **DC 5.5×2.5mm** 圆口电源输入
- **自锁开关机键**
- 两组散热风扇位（内置风扇 + 板载 **2× 4Pin 12V 风扇接口**）

## 上电与连接步骤

1. 将 **12V 20A（240W）** 电源适配器接入机身的 DC 电源圆口，并接通市电。
2. 用 **USB4 数据线**把 AI Studio Pro 连到电脑的 USB4 / 雷电 4 口。
3. 按下自锁开机键，接通设备电源（电源指示灯点亮）。
4. 观察链路指示灯：USB4 灯常亮说明物理链路正常。
5. 在电脑系统（Ubuntu 22.04.5）中安装 310P NPU 驱动包和固件（见[驱动与固件安装](/docs/products/orangepi-ai-studio-pro/guide/driver-setup)）。

## 双芯识别验证

装好驱动后执行 `npu-smi` 查看设备列表。由于是双 310P 卡，系统里可以看到对应的多颗 NPU 设备（每颗处理器对应各自的设备编号，使用 `npu-smi info -l` 查看具体 `NPU ID` 列表）。

> 双芯设备的内存（96GB/192GB）与 SPI Flash（2×32MB）也是按两颗处理器独立配置的，调度推理任务时需按工具链指定的 device id 分配到对应芯片上。
