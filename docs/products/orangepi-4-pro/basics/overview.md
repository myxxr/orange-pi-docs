---
title: Orange Pi 4 Pro 基本介绍
description: 介绍 Orange Pi 4 Pro 的处理器规格、适用场景与目标用户，帮助你在选型阶段判断这块板子能否满足项目需求。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi 4 Pro 基本介绍

<img src={useBaseUrl('/img/products/orangepi-4-pro.webp')} alt="Orange Pi 4 Pro 开发板" width="520" />

本文回答三个问题：Orange Pi 4 Pro 用的是什么芯片、能拿来做什么、适合谁用。如果你手上已经有一块板子、只想尽快点亮，请直接看[快速上手](/docs/products/orangepi-4-pro/guide/quick-start)。

## 什么是 Orange Pi 4 Pro

Orange Pi 4 Pro 采用了全志 A733 八核处理器，集成八核高性能 CPU，采用双核 Arm Cortex-A76 + 六核 Arm Cortex-A55 大小核架构，12nm 制程，最高主频 2.0GHz；支持 3T NPU，满足边缘智能 AI 加速应用；最高支持 16GB LPDDR5，支持最高 8K@24fps H.265/VP9/AVS2 视频格式解码，支持最高 4K@30fps H.265/H.264 视频格式编码；接口丰富，包括千兆以太网、PCIe 3.0、USB 3.0、MIPI-CSI、MIPI-DSI、40Pin 扩展接口等常用功能接口。支持 Ubuntu、Debian、Android13 等操作系统。

完整参数表见[硬件规格](/docs/products/orangepi-4-pro/basics/hardware-specs)。

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [开发板视图与接口位置](/docs/products/orangepi-4-pro/basics/board-layout) | 说明 Orange Pi 4 Pro 顶层视图、底层视图与接口详情图的查阅位置，以及 PCB 尺寸、定位孔等机械参数，用于安装外壳或固定开发板。 |
| [Orange Pi 4 Pro 硬件规格](/docs/products/orangepi-4-pro/basics/hardware-specs) | Orange Pi 4 Pro 的处理器、内存、存储、无线、网络、显示、摄像头、USB、音频与扩展接口完整参数表，选型和接线前先核对这里。 |
| [快速上手](/docs/products/orangepi-4-pro/guide/quick-start) | Orange Pi 4 Pro 从配件准备、下载镜像、烧录 TF 卡到首次启动与登录的一站式上手流程。 |
| [准备需要的配件](/docs/products/orangepi-4-pro/guide/accessories) | 列出点亮 Orange Pi 4 Pro 所需的全部配件及各自的技术要求，包括 TF 卡规格、电源规格与串口模块电平要求。 |
| [下载镜像与资料](/docs/products/orangepi-4-pro/guide/download) | 给出 Orange Pi 4 Pro 中文/英文官方资料下载入口，以及镜像、源码、原理图、官方工具的存放位置说明。 |
| [Windows 下烧录 Linux 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-linux-windows) | 在 Windows PC 上使用 balenaEtcher 或 Win32DiskImager 把 Debian/Ubuntu 镜像烧写到 TF 卡的完整步骤，含格式化与盘符核对要点。 |
| [Ubuntu 下烧录 Linux 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-linux-ubuntu) | 在 Ubuntu PC 上解压、校验 Debian/Ubuntu 镜像并用 balenaEtcher 烧写到 TF 卡的完整步骤，含 sha256 校验和命令。 |
| [烧写 Android 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-android-tf) | 使用 PhoenixCard 4.2.8 在 Windows 下把 Android 镜像以「启动卡」方式烧写到 TF 卡，含 Visual C++ 依赖安装与烧录后分区显示的说明。 |
| [烧写 Android 镜像到 eMMC](/docs/products/orangepi-4-pro/guide/flash-android-emmc) | 借助 TF 卡量产卡方式，用 PhoenixCard 4.2.8 把 Android 固件写入 Orange Pi 4 Pro 板载 eMMC 模块的两步操作流程。 |
| [启动开发板](/docs/products/orangepi-4-pro/guide/boot) | Orange Pi 4 Pro 首次上电的完整接线与供电步骤，以及供电不足导致反复重启的排查方法。 |
| [调试串口的使用方法](/docs/products/orangepi-4-pro/guide/serial-console) | 通过 3.3V USB 转 TTL 模块连接 Orange Pi 4 Pro 调试串口，在 Ubuntu（putty）和 Windows（MobaXterm）下查看系统启动 Log 的配置方法。 |
| [使用 40 pin 接口 5V 引脚供电](/docs/products/orangepi-4-pro/guide/power-40pin-5v) | 在 Type-C 供电不足或不方便时，改用 40 pin 扩展接口的 5V 与 GND 引脚给 Orange Pi 4 Pro 供电的接线方法与注意事项。 |
| [镜像烧录](/docs/products/orangepi-4-pro/guide/flashing) | Orange Pi 4 Pro 的 TF 卡 / eMMC / NVMe 等启动介质与 Linux、Android 镜像烧录方式总览。 |
| [烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme) | 借助 TF 卡启动的 Linux 系统，用 nand-sata-install 把系统写入板载 eMMC 或 SPI Flash + NVMe SSD 的完整步骤与注意事项。 |
| [从 NVMe 硬盘启动系统](/docs/products/orangepi-4-pro/guide/boot-from-nvme) | 把 Linux 系统装到 M.2 NVMe SSD 并让板载 SPI Flash 引导启动的完整步骤：准备、分区、nand-sata-install、烧写 SPI 引导、验证与常见问题。 |
| [系统备份与根分区扩容](/docs/products/orangepi-4-pro/guide/system-backup) | 使用官方 opi-bkimg 脚本备份当前 Linux 系统为可烧录镜像，以及 TF 卡 rootfs 自动扩容、禁止扩容、手动调整分区容量的方法。 |
| [首次登录与初始设置](/docs/products/orangepi-4-pro/guide/login) | Orange Pi 4 Pro 官方 Linux 镜像的默认账号、自动登录设置、登录方式与修改密码等初始设置。 |
| [网络配置](/docs/products/orangepi-4-pro/guide/network) | Orange Pi 4 Pro 的千兆以太网、板载 Wi-Fi 6、静态 IP 与 SSH 配置。 |
| [无线与蓝牙](/docs/products/orangepi-4-pro/guide/wireless) | Orange Pi 4 Pro 板载 Wi-Fi 6 与蓝牙 5.4 的连接、create_ap 创建热点与排查方法。 |
| [存储与启动介质](/docs/products/orangepi-4-pro/guide/storage) | Orange Pi 4 Pro 的 TF 卡、eMMC 模块、M.2 NVMe SSD 与 SPI Flash 说明。 |
| [显示与视频输出](/docs/products/orangepi-4-pro/guide/display) | Orange Pi 4 Pro 的 HDMI、10.1 寸 MIPI LCD 配置与旋转、HDMI 转 VGA，以及 Debian Bullseye 下的 GPU 加速与视频硬解。 |
| [音频输出与录音](/docs/products/orangepi-4-pro/guide/audio) | Orange Pi 4 Pro 的耳机、喇叭、HDMI 音频播放与板载麦克风录音方法，含声卡设备号（hw:0,0 / hw:1,0）与排查表。 |
| [MIPI 摄像头（OV13850 / IMX219）](/docs/products/orangepi-4-pro/guide/camera) | Orange Pi 4 Pro 连接 OV13850 与 IMX219 MIPI 摄像头的方法，以及用 v4l2_opencv_demo 的 C++ / Python 示例打开摄像头的步骤。 |
| [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio) | Orange Pi 4 Pro 的 40Pin 引脚定义表、电气注意事项、用 orangepi-config 启用 SPI/I2C/UART/PWM 的方法与 5V 供电说明。 |
| [WiringOP 与 40Pin 外设测试](/docs/products/orangepi-4-pro/guide/wiringop) | 使用官方预装的 wiringOP 与 wiringOP-Python 控制 Orange Pi 4 Pro 的 GPIO，并测试 SPI3、I2C、UART7、PWM 的完整命令与接线要点。 |
| [供电方式](/docs/products/orangepi-4-pro/guide/power) | Orange Pi 4 Pro 的 Type-C 电源要求、开关机按键、PoE 供电与 40Pin 5V 引脚供电说明。 |
| [板载 LED、温度传感器与系统信息](/docs/products/orangepi-4-pro/guide/hardware-monitor) | 控制 Orange Pi 4 Pro 板载状态 LED、读取 A733 五个温度传感器、查看芯片 chipid、测试硬件看门狗以及开关机与重启的方法。 |
| [Linux 下 ADB 调试](/docs/products/orangepi-4-pro/guide/adb) | 在 Ubuntu 电脑上通过网络或 USB 数据线使用 adb 登录 Orange Pi 4 Pro 的 Linux 系统、推送文件与重启开发板的方法。 |
| [系统更新与软件源](/docs/products/orangepi-4-pro/guide/os-update) | Orange Pi 4 Pro 的 Ubuntu / Debian 系统更新、软件源替换与版本升级注意事项。 |
| [常见问题 FAQ](/docs/products/orangepi-4-pro/guide/faq) | Orange Pi 4 Pro 启动、显示、烧录、网络、GPIO、摄像头与 Android 常见问题排查。 |
| [NPU 使用（模型转换与板端部署）](/docs/products/orangepi-4-pro/guide/npu) | 在全志 ACUITY 环境中转换、量化模型为 NBG，并在 Orange Pi 4 Pro 上用官方 ai-sdk 部署 yolov5、resnet50 等示例的完整流程。 |
| [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android) | Orange Pi 4 Pro 的 Android 13 镜像、功能适配情况、ADB 调试、Wi-Fi 与热点、ROOT、40Pin 测试和摄像头/LCD 使用说明。 |
| [源码编译：Linux SDK 与 Android 13](/docs/products/orangepi-4-pro/guide/sdk-build) | 在 Ubuntu 22.04 x86_64 电脑上用 orangepi-build 编译 Orange Pi 4 Pro 的 U-Boot、Linux 内核、rootfs 与完整镜像，以及编译 Android 13 源码的方法。 |
| [常用软件安装](/docs/products/orangepi-4-pro/guide/software) | Orange Pi 4 Pro 官方 Linux 镜像启用 Docker、安装 Home Assistant / OpenCV / 宝塔面板 / Qt / ROS 2、更换 pip 源以及安装内核头文件的步骤。 |

## 社区折腾精选

以下内容由社区开发者提供，属于非官方进阶方案，动手前请注意备份并阅读风险说明：

- [移植主线 Linux 7.3.6（GPU/NPU/HDMI 全打通）](/docs/community-guides/kernel/4pro-mainline-7-3) — 将原厂 6.6.98 内核升级为主线 7.3.6，支持 PowerVR GPU、VIP9000 NPU 与 HDMI 桌面，提供安全旁路安装步骤。
- [用 sunxi-cedar-vaapi 打通 VA-API 硬解硬编（Chromium / FFmpeg / mpv）](/docs/community-guides/display-desktop/sunxi-cedar-vaapi) — 把 CedarX 接到标准 VA-API；本站已在 4 Pro（A733）上实测 FFmpeg H.264/HEVC 硬解与硬编通过（Chromium/mpv 未测）。

## Orange Pi 4 Pro 的用途

我们可以用它实现：

- 一台小型的 Linux 桌面计算机
- 一台小型的 Linux 网络服务器
- Android 平板
- Android 游戏机等

当然还有其他更多的功能，依托强大的生态系统以及各式各样的扩展配件，Orange Pi 可以帮助用户轻松实现从创意到原型再到批量生产的交付。

## Orange Pi 4 Pro 是为谁设计的

Orange Pi 开发板不仅仅是一款消费品，同时也是给任何想用技术来进行创作创新的人设计的。它是一款简单、有趣、实用的工具，你可以用它去打造你身边的世界。

:::note
**适用型号**：本文描述的是 Orange Pi 4 Pro（全志 A733）。同系列其他型号所用 SoC 不同，参数与软件支持情况不能互相套用。
:::

## 官方资料

- **官网产品详情页**：[Orange Pi 4 Pro 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-4-Pro.html)
- **官网参数页**：[Orange Pi 4 Pro 硬件参数](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-Pi-4-Pro.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi 4 Pro 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-4-Pro.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
