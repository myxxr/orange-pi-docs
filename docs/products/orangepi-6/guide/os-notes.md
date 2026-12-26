---
title: 多系统支持说明
description: Orange Pi 6 支持的 OpenHarmony、Debian、Ubuntu、Android、Windows 与 ROS2 系统特点。
slug: os-notes
sidebar_position: 6
---

# 多系统支持说明

与仅支持 ARM64 Linux 的多数开发板不同，Orange Pi 6 官方列出了 **6 类系统**支持：OpenHarmony、Debian、Ubuntu、Android、Windows 和 ROS2。本页整理各系统的适用方向与使用提示。

## 系统支持一览

| 系统 | 适用方向 | 说明 |
| --- | --- | --- |
| **Ubuntu** | 通用 Linux 桌面、服务器、AI 开发 | 社区生态完善，常用开发工具链齐全 |
| **Debian** | 轻量 Linux 服务器与稳定运行环境 | 适合长期运行的网关、服务节点 |
| **Windows** | Windows 应用与图形软件、部分工业软件 | 具体支持的 Windows 版本、驱动与镜像形态请以官方发布页面为准 |
| **OpenHarmony** | 国产操作系统与分布式应用开发 | 适合鸿蒙生态适配验证 |
| **Android** | 智能终端、交互大屏、多媒体应用 | 图形界面与触控场景友好 |
| **ROS2** | 机器人开发（智能小车、机械臂） | 官方列出支持 ROS2，适合机器人多节点通信与运动控制 |

## 系统镜像不可混刷

- 各系统的启动引导配置与固件要求可能不同，**不要假设同一套 SPI Flash 固件能直接引导所有系统**。切换不同系统家族时，若遇到无法启动，请按该镜像官方说明检查 SPI Flash 固件或烧录方式。
- 下载镜像时务必核对型号为 **Orange Pi 6**（不是 Orange Pi 6 Plus，也不是 Orange Pi 5 系列），两者 CPU 平台代次、内存规格与网口都不同。

## ROS2 与 AI 应用

Orange Pi 6 的综合算力为 **45 TOPS（CPU + NPU + GPU）**，其中 NPU 单独为 **28.8 TOPS**：
- 使用 NPU 加速推理时，需要配合此芯平台对应的 NPU 推理框架与工具链（模型量化与转换工具随官方资料发布）。
- GPU 支持硬件光线追踪和 8K 解码，适合视频预处理、视觉渲染与图形负载；NPU 与 GPU 调用方式不通用，部署模型前请先确认模型目标后端。

## 内核与设备树定制

涉及修改内核配置、设备树或更换 Windows/Linux 引导配置时，建议先备份可启动的 TF 卡或 SSD 副本，确保随时能恢复启动。
