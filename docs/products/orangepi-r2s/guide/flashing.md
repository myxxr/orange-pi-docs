---
title: 镜像烧录
description: R2S 的 TF 卡烧录、USB 存储烧录与 KyDevTool 刷写 eMMC 完整步骤。
slug: flashing
sidebar_position: 2
---

# 镜像烧录

R2S 支持从 TF 卡、板载 eMMC 或 USB 存储设备启动。烧录前建议想清楚是从 TF 卡还是从 eMMC 启动，避免插卡后系统优先级产生混淆。

## 介质与工具对照

| 目标介质 | 工具与方式 |
| --- | --- |
| TF 卡（通过 TF 卡转接口） | Windows / Ubuntu 下 **balenaEtcher** |
| 板载 8GB eMMC | Windows 下专用 **`KyDevTool.exe`** + USB2.0 公对公数据线（配合 MASKROM 模式） |
| USB 存储设备 | 官方手册 2.6 节「烧写 Linux 镜像到 USB 存储设备中的方法」 |

## 烧录 Linux 到 TF 卡（balenaEtcher）

1. 下载 R2S 对应镜像并解压得到 `.img` 文件。
2. 通过读卡器或 TF 卡转接口将 TF 卡接入电脑。
3. 用 balenaEtcher 选择镜像与目标 TF 卡进行烧录，完成后插入开发板卡槽并上电。

## 烧录 Linux 到 eMMC（KyDevTool）

这是 R2S 特有的烧录方式，需要一根 **品质良好的 USB2.0 公对公数据线**。

1. 从官网 R2S 资料下载页下载 `KyDevTool.zip` 并解压，打开其中的 `KyDevTool.exe`。
2. 准备进入烧录模式：
   - 先用 USB2.0 公对公数据线连接开发板的 **USB2.0 烧录接口**与 Windows 电脑（注意是用于软件升级/烧录的 USB2.0 口，不是 USB3.0 口）。
   - 确保开发板此时**没有连接电源**。
   - 按住板上的 **MASKROM** 按键，再插入电源线让开发板进入 MaskROM 烧录状态（随后在 KyDevTool 中确认识别到设备后松开按键）。
3. 在 KyDevTool 中按手册提示选择下载好的 Linux 镜像并执行烧录。
4. 烧录完成后断开连接、重新拔插上电启动。

:::warning
使用 USB 公对公线烧录前，**先插 USB 线再接电源**，严格按 KyDevTool 界面提示操作；不要在系统正常运行中途拔插烧录线导致供电异常。若识别不到 MaskROM 设备，换一根确认带数据传输功能的 USB2.0 公对公线并重试。
:::

## USB 存储设备启动

官方手册支持把 Linux 镜像烧到 USB 存储设备并从 USB 启动。操作时先确认当前固件/系统支持对应的 USB 启动顺序，避免与已插入的 TF 卡混淆。
