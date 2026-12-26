---
title: 快速上手
description: Orange Pi 6 Plus 的配件、首次启动步骤与电池/供电注意事项。
slug: quick-start
sidebar_position: 1
---

# 快速上手

Orange Pi 6 Plus 面向高性能端侧 AI 和多负载场景，首次使用建议先接标准 100W PD 电源点亮，再逐步加装 SSD 和无线模块。

## 准备配件

| 配件 | 要求 |
| --- | --- |
| 电源适配器 | **Type-C PD 20V，标准 100W**（含可靠 Type-C 线材） |
| 存储介质 | 品牌 TF 卡（Class 10+）或 M.2 KEY-M 2280 NVMe SSD（PCIe 4-Lane） |
| 显示器 | DP 1.4 显示器线、HDMI 线或支持 DP 的 Type-C 显示器线 |
| USB 键鼠 | USB-A 键鼠（板载 2× USB3.0 + 2× USB2.0） |
| 网线（可选） | 2.5G/5G 网线或普通超五类/六类线（用于连接 5G 网口测试链路） |
| 散热风扇 | PWM 风扇（接板载 PWM 风扇接口） |

## 首次点亮步骤

1. 断电状态下安装好 TF 卡（或 NVMe SSD），并用螺丝固定 SSD。
2. 连接显示器（例如 DP 或 HDMI 口）和 USB 键鼠。
3. 插上网线（如有）。
4. 将 100W PD 电源接入标注 **Type-C PD 20V IN** 的接口，打开电源。
5. 检查指示灯：开机指示灯亮起；系统启动后系统指示灯工作。若电池充电接口接了电池且处于充电状态，还有专门的电池充电指示灯。

## 默认账号

官方 Linux 镜像的默认账号与密码请以官网该型号镜像说明或用户手册为准（首次登录后请立即执行 `passwd` 修改密码）。如果是首次安装无显示，优先检查显示器接口与线缆类型，并接入 UART 调试串口查看内核日志。

## 下一步

- 大容量存储（双 NVMe）挂载方法见[存储与高速扩展](/docs/products/orangepi-6-plus/guide/storage)。
- 双 5G 网口与网络吞吐优化见[网络配置](/docs/products/orangepi-6-plus/guide/network)。
- 移动供电（电池接口）见[供电与电池管理](/docs/products/orangepi-6-plus/guide/power-battery)。
