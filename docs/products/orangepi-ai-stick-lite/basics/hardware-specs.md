---
title: Orange Pi AI Stick Lite 硬件规格
description: Orange Pi AI Stick Lite的处理器、内存、存储、网络、接口、供电与尺寸参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi AI Stick Lite 硬件规格

以下规格整理自 Orange Pi 官方 Wiki 的 Orange Pi AI Stick Lite 页面。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| AI处理器 | 芯片系列：Lightspeeur® 光矛®; 芯片型号：SPR2801S; 能耗效率：9.3 TOPs/Watt; 超低功耗：2.8 TOPs @300mW; 峰值性能：5.6 TOPs @100MHz; 硬件接口：SDIO3.0 eMMC 4.5; 芯片封装：BGA (7mm*7mm); 制造工艺：28nm |
| 接口标准 | USB 2.0,USB3.0 Type-A |
| 传输带宽 | read bandwidth=68.00MB/s, write bandwidth=84.69MB/s |
| 开源框架 | Caffe，Tensorflow，PyTorch（PyTorch暂时只支持分类任务） |
| 支持模型 | VGG，SSD |
| 操作系统 | X86 Linux（Ubuntu 16.04） ARM Linux ARM Android（ARM v7，ARM v8） |
| 工作电压 | DC 5V 200mA |
| 工作温度 | 0° C to 40° C |
| 存储温度 | 20° C to 80° C |
| 外形尺寸 | 66.5 mm x 20.5 mm x 10.8 mm |
| 软件提供 | Plai™(基于PyTorch的”full-stack”框架); 开放ARM、X86 SDK，内置1到2个模型演示； 模型训练工具PlaiTM。 |
| 备注 | PLAI训练工具及其相关资料可免费提供 |

:::note
**资料来源**:[Orange Pi 官方 Wiki — Orange Pi AI Stick Lite](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_AI_Stick_Lite)。不同批次或版本可能存在配置差异(如 eMMC 空贴、内存容量选配等),请以实物与官方最新资料为准。
:::

:::warning
**接线与供电**:接线前请断开电源,确认电压与接口定义;不要把 5V 直接接到 3.3V GPIO。具体引脚定义以官方手册与引脚图为准。
:::

下一步建议查看[快速上手](/docs/products/orangepi-ai-stick-lite/guide/quick-start)或[Orange Pi AI Stick Lite 概览](/docs/products/orangepi-ai-stick-lite/basics/overview)。
