---
title: 准备需要的配件
description: 列出点亮 Orange Pi 4 Pro 所需的全部配件及各自的技术要求，包括 TF 卡规格、电源规格与串口模块电平要求。
slug: accessories
sidebar_position: 1
---

# 准备需要的配件

下表是让开发板正常启动并进入系统所需的全部配件。其中 TF 卡等级、电源电压、串口模块电平这三项最容易踩坑，采购时请逐项核对。

| 序号 | 配件 | 要求与说明 |
| --- | --- | --- |
| 1 | TF 卡 | 最小 8GB 容量的 class10 级或以上的高速闪迪卡 |
| 2 | TF 卡读卡器 | 用于读写 TF 卡 |
| 3 | 显示器 | HDMI 接口的显示器 |
| 4 | HDMI 连接线 | HDMI 转 HDMI 连接线，用于将开发板连接到 HDMI 显示器或者电视进行显示 |
| 5 | 10.1 寸 MIPI 屏幕 | 用于显示开发板的系统界面（此屏幕包括转接板和 OPi 5 Plus / OPi 5B / OPi 5 / OPi 5 Pro / OPi 5 Max / OPi 4A / OPi 4 Pro 通用），套件含转接板、31pin 转 40pin 排线、30pin MIPI 排线和 12pin 触摸屏排线，可选 |
| 6 | 电源适配器 | Orange Pi 4 Pro 建议使用 5V/3A 的 Type-C 电源供电 |
| 7 | USB 鼠标和键盘 | 只要是标准 USB 接口的鼠标和键盘都可以，鼠标和键盘可以用来控制 Orange Pi 开发板 |
| 8 | USB 摄像头 | 可选 |
| 9 | 网线 | 百兆或者千兆网线，用于将开发板连接到因特网 |
| 10 | USB 2.0 公对公数据线 | 用于 adb 调试、烧录镜像到 eMMC 等功能 |
| 11 | USB 转 TTL 模块和杜邦线 | 使用串口调试功能时需要 |
| 12 | X64 电脑 | Ubuntu 22.04 PC（可选，用于编译 Android 和 Linux 源码）；Windows PC（用于烧录 Android 和 Linux 镜像） |

## 电源要求

开发板的 Type-C 电源接口不支持 PD 协商功能，只支持固定的 5V 电压输入。

:::warning
必须使用输出电压为 5V 的电源适配器（5V/3A，5V/4A 也可以）。切勿插入电压输出大于 5V 的电源适配器，会烧坏开发板。

系统上电启动过程中很多不稳定的现象基本都是供电有问题导致的，所以一个靠谱的电源适配器很重要。如果启动过程中发现有不断重启的现象，请更换电源或者 Type C 数据线再试。
:::

## 串口模块电平要求

:::warning
开发板调试串口使用的 TTL 电平是 3.3V 的。请确认 USB 转 TTL 模块工作在 3.3V 电平，接成 5V 电平的模块可能损坏开发板。
:::

:::note
**适用型号**：表中第 5 项 10.1 寸 MIPI 屏幕的转接板同时兼容 OPi 5 Plus / OPi 5B / OPi 5 / OPi 5 Pro / OPi 5 Max / OPi 4A / OPi 4 Pro，但屏幕排线接法请以屏幕自带的转接板说明为准，组装与启用步骤见[显示与视频输出](/docs/products/orangepi-4-pro/guide/display)。

可选配件还有 **2pin、1mm 间距的喇叭**（接板载喇叭座）和 MIPI 摄像头（OV13850 / IMX219，见[摄像头文档](/docs/products/orangepi-4-pro/guide/camera)）。
:::

配件齐备后，下一步是[下载镜像与资料](/docs/products/orangepi-4-pro/guide/download)。
