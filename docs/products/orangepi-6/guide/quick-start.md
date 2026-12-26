---
title: 快速上手
description: Orange Pi 6 的配件选择（PD 电源、M.2 存储、无线模块）与首次开机流程。
slug: quick-start
sidebar_position: 1
---

# 快速上手

Orange Pi 6 采用此芯 12 核平台与 PD 20V 供电架构，接口丰富但首次点亮要确认电源和存储都已到位。本页参数与接口依据官网参数页与详情页整理。

## 准备配件

| 配件 | 要求与说明 |
| --- | --- |
| 电源适配器 | **支持 PD 20V 输出的 Type-C 电源**（兼容 65W / 100W 功率等级），配优质 Type-C 线 |
| 启动介质 | TF 卡（Class 10 及以上品牌卡）或已写入系统的 **M.2 NVMe SSD**（M-KEY 2280） |
| 显示器与线缆 | HDMI 线（接 HDMI 2.0 口）或 DP 线 / 支持 DP 输出的 Type-C 线 |
| USB 键鼠 | USB-A 键鼠（板载 2× USB3.0 + 2× USB2.0） |
| 网线（可选） | 千兆或 2.5G 网线（板载双 2.5G 网口） |
| Wi-Fi 模块（可选） | 如需无线联网，自购 **M.2 KEY-E** 规格 Wi-Fi 模块与天线 |
| 散热风扇（建议） | PWM 调速风扇接板载风扇接口，高负载下帮助散热 |

## 首次启动步骤

1. **断电状态下**安装好存储介质（插好 TF 卡或 NVMe SSD）以及需要自配的 Wi-Fi 模块。
2. 用 HDMI 或 DP 线连接显示器，接上 USB 键鼠。
3. 如需有线网络，插上网线。
4. 将支持 **PD 20V** 的 Type-C 电源接入主板电源口并通电。
5. 观察上电指示灯与系统指示灯（若未自动启动或需要选择设备，可使用板载电源键/复位键；BOOT 键用于烧录模式）。

## 默认账号

- 官方 Linux 镜像（Ubuntu / Debian）的默认账号与密码请以官网下载页镜像说明或官方用户手册为准（香橙派 Linux 镜像常见默认用户为 `orangepi` 或 `root`）。
- 首次登录成功后，建议立即执行 `passwd` 修改默认密码，并检查系统时间与时区：

```bash
passwd
sudo timedatectl set-timezone Asia/Shanghai
date
```

## 后续指引

- 烧录方法与介质选择见[镜像烧录与存储](/docs/products/orangepi-6/guide/storage-flashing)。
- 系统镜像选择（Ubuntu / Windows / OpenHarmony 等）见[多系统支持](/docs/products/orangepi-6/guide/os-notes)。
- 若开机无显示，接入 UART 调试串口（预留接口）查看日志，接线前查阅官方手册确认针脚与波特率。
