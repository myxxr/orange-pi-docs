---
title: 快速上手
description: Orange Pi AI Stick Lite 接入电脑、驱动与使用说明。
slug: quick-start
sidebar_position: 1
---

# Orange Pi AI Stick Lite 快速上手

Orange Pi AI Stick Lite 是一款 USB AI 加速棒,不是独立启动的单板电脑;它通过 USB 接入主机,为主机提供实时深度学习推理能力。

## 准备

| 项目 | 说明 |
| --- | --- |
| 主机 | 支持 X86 Linux(Ubuntu 16.04 等)或 ARM Linux / Android 主机 |
| 接口 | USB 2.0 / USB 3.0 Type-A 接口,供电要求 DC 5V 200mA |
| 软件 | 按官方 Wiki 获取驱动、SDK 与示例模型 |

## 接入与识别

1. 将 AI Stick Lite 直接插入主机的 USB 接口(必要时使用带供电的 USB HUB)。
2. 在主机上确认 USB 设备已被识别:

```bash title="查看已识别的 USB 设备"
lsusb
```

3. 按官方 Wiki 中的说明安装驱动与运行时环境。

## 支持能力

- 芯片:Lightspeeur SPR2801S,峰值性能 5.6 TOPS@100MHz,能耗效率 9.3 TOPs/W。
- 框架:Caffe、TensorFlow、PyTorch(以官方 Wiki 说明为准);支持 VGG、SSD 等模型。
- 官方提供 Plai 工具链与 ARM / X86 SDK。

:::note
**以官方 Wiki 为准**:驱动安装、模型转换与调用示例请参考 [Orange Pi 官方 Wiki — Orange Pi AI Stick Lite](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_AI_Stick_Lite)。
:::

## 下一步

- [Orange Pi AI Stick Lite 硬件规格](/docs/products/orangepi-ai-stick-lite/basics/hardware-specs)
- [Orange Pi AI Stick Lite 概览](/docs/products/orangepi-ai-stick-lite/basics/overview)
- [资源下载](/docs/reference/downloads)
