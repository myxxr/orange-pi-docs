---
title: 快速上手
description: Orange Pi AIFLY 的配件、首次启动与 Ubuntu 22 / OpenHarmony 系统入门。
slug: quick-start
sidebar_position: 1
---

# 快速上手

Orange Pi AIFLY 是一块 5V 供电的轻量级 AI 视觉板，体积小巧、功耗低，适合装在无人机或移动巡检设备上使用。本页依据官网参数页与产品详情页整理。

## 准备配件

| 配件 | 要求 |
| --- | --- |
| 电源 | Type-C **5V** 电源适配器（建议使用 5V/3A 及以上足功率品牌电源，外接多个外设时保证电流充足） |
| 存储 | 品牌 TF 卡（Class 10 以上）或已安装好的 eMMC 模块 / M.2 NVMe SSD |
| 显示器（调试时用） | HDMI 2.0 线 + HDMI 显示器 |
| USB 键鼠（调试时用） | USB 键鼠（板载 1× USB3.0 + 1× USB2.0） |
| 网线（可选） | 千兆网线 |
| 摄像头（可选） | 与 15Pin 或 22Pin/30Pin 座子匹配的 MIPI CSI 摄像头及对应排线 |

## 首次启动步骤

1. 断电状态下插入烧录好对应系统镜像的 TF 卡（或确认 eMMC/SSD 已写好系统）。
2. 如需先验证显示，用 HDMI 线连接显示器与板载 HDMI 2.0 接口。
3. 接上 USB 键鼠（视板载 USB 口数量连接 HUB 或单接键盘）。
4. 插入网线（方便后续 SSH 登录）。
5. 接入 Type-C 5V 电源上电，等待系统引导。

## 默认账号说明

官网参数页未给出默认用户名与密码。官方支持 **Ubuntu 22** 与 **OpenHarmony 6.1 LTS** 两套不同系统：
- 使用 **Ubuntu 22** 镜像时，默认账户与密码请查看官网对应镜像说明或用户手册（首次登录后请用 `passwd` 修改默认密码）。
- 使用 **OpenHarmony 6.1 LTS** 时，应用与设备登录方式遵循 OpenHarmony 开发流程（如使用 hdc 工具调试）。

首次使用建议通过 `ssh` 或串口进入系统后执行：

```bash
uname -a
cat /etc/os-release
lsblk
free -h
```

确认当前运行的系统版本与可用存储容量。
