---
title: 准备需要的配件
description: 列出点亮 Orange Pi 4 Pro 必需的配件与按需选购的可选配件，包括 TF 卡规格、电源规格、串口模块电平要求与各可选件的适用场景。
slug: accessories
sidebar_position: 1
---

# 准备需要的配件

本页把官方手册列出的配件按「**必需**」与「**可选 / 按需**」区分开：让开发板第一次跑起来其实只需要 **TF 卡 + 读卡器 + 5V/3A 电源 + 一台电脑**；显示器、键鼠、网线、串口模块、MIPI 屏幕、摄像头等属于按使用场景选购的可选件。

:::tip
**最小启动清单（仅用调试串口 / SSH 的场景）**：TF 卡、TF 卡读卡器、5V/3A Type-C 电源适配器、烧录镜像用的电脑。要接显示器当桌面用，再加 HDMI 显示器、HDMI 线和 USB 键鼠即可。
:::

## 必需配件

| 配件 | 要求与说明 |
| --- | --- |
| TF 卡 | 最小 8GB 容量、class10 级或以上的高速卡（建议闪迪等品牌）；启动优先级高于 eMMC，是最常用的系统盘 |
| TF 卡读卡器 | 用于在电脑上读写 TF 卡、烧录镜像 |
| 电源适配器 | 推荐 **5V/3A 的 Type-C 电源**（5V/4A 亦可）。开发板 Type-C 口不支持 PD 协商，只接受固定 5V 输入 |
| 电脑 | 用于烧录镜像：**Windows PC**（balenaEtcher / Win32Diskimager / PhoenixCard）或 **Ubuntu PC** 任选其一即可 |

## 可选配件（按使用场景）

| 配件 | 适用场景 | 要求与说明 |
| --- | --- | --- |
| HDMI 显示器 | 桌面版系统、首次上电看画面 | 带 HDMI 输入的显示器或电视（普通笔记本 HDMI 口一般只支持输出，不能当显示器用） |
| HDMI 连接线 | 同上 | HDMI 转 HDMI 线 |
| USB 鼠标和键盘 | 桌面版系统操作 | 标准 USB 接口的鼠标键盘即可；仅用 SSH/串口时可省 |
| 网线 | 有线联网、SSH 登录、`create_ap` 热点等 | 百兆或千兆网线；不接网线也可通过 Wi-Fi 联网 |
| USB 转 TTL 模块 + 杜邦线 | 调试串口查看启动 Log、排查无法启动 | **必须使用 3.3V 电平**的 USB 转 TTL 模块（如 CH340/CP2102 等），接线见[调试串口](/docs/products/orangepi-4-pro/guide/serial-console) |
| 10.1 寸 MIPI 屏幕 | 需要小尺寸显示/触摸屏 | 套件含转接板、31pin 转 40pin 排线、30pin MIPI 排线和 12pin 触摸屏排线；转接板兼容 OPi 5 Plus / 5B / 5 / 5 Pro / 5 Max / 4A / 4 Pro；需在 `orangepi-config` 中开启 `lcd`，见[显示与视频输出](/docs/products/orangepi-4-pro/guide/display) |
| USB 摄像头 | 需要 UVC 摄像头 | Android 下可用官方 `usbcamera.apk` 测试 |
| MIPI 摄像头 | 需要 OV13850 / IMX219 摄像头 | 官方适配 OV13850（1300 万）与 IMX219（800 万），接 CAM1/CAM2，见[MIPI 摄像头](/docs/products/orangepi-4-pro/guide/camera) |
| 2pin 1mm 喇叭 | 需要外放音频 | 接板载喇叭座（2pin、1mm 间距），与耳机共用 ES8323 声卡 |
| USB 2.0 公对公数据线 | adb 调试、USB Device 模式 | 品质良好的 USB 2.0 公对公线（能传数据的线，非纯充电线），见 [Linux 下 ADB 调试](/docs/products/orangepi-4-pro/guide/adb) |
| Ubuntu 22.04 x64 电脑 | 编译 Linux SDK / Android 源码 | 仅编译源码时需要；只是烧录镜像的话普通 Windows/Ubuntu 电脑即可 |
| eMMC 模块 / NVMe SSD | 需要板载或高速大容量存储 | eMMC 可选 16/32/64/128GB；NVMe 走 M.2 M-KEY（PCIe 3.0 x1），写入方法见[烧写 Linux 到 eMMC / NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme) |
| 散热片、外壳、扩展板等 | 长时间满载、固定安装或扩展功能 | 外壳螺丝请使用直径不超过 3.0mm 的螺柱 |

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

## 常见问题

| 问题 | 说明 |
| --- | --- |
| 没有 HDMI 显示器能用吗？ | 可以。用调试串口或网线 SSH 登录即可操作；首次配置 Wi-Fi 建议用串口或先接有线网 |
| 没有 USB 转 TTL 模块能启动吗？ | 可以。它不是启动必需件，只在需要看启动日志、排查无法启动时强烈建议准备 |
| 可以用普通手机充电器吗？ | 只要输出是 5V 且电流达到 3A 的 Type-C 充电器/适配器即可；不支持 PD 协商的普通 5V 充电头更稳妥 |
| 烧录镜像必须用 Ubuntu 吗？ | 不必。Windows 下用 balenaEtcher/Win32Diskimager 即可烧录 Linux 镜像；Android 镜像只能用 Windows + PhoenixCard。Ubuntu 22.04 是编译源码时才需要 |

配件齐备后，下一步是[下载镜像与资料](/docs/products/orangepi-4-pro/guide/download)。
