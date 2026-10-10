---
title: 章节与 slug 对照表
description: Orange Pi 4 Pro 用户手册全文章节到 Docusaurus slug 的对照表，供站内链接 /docs/章节/slug 使用。
slug: slug-map
sidebar_position: 1
---

# 章节与 slug 对照表

本表是站内链接的唯一依据。站内链接一律写成 `/docs/章节目录/slug` 的形式，例如 `/docs/getting-started/boot`。**slug 本身不含目录前缀**。

## 命名约定

- slug 只含小写英文字母、数字和连字符，不含中文、不含目录分隔符。
- 一个手册小节对应一个 slug；手册小节过长时拆分，过短时合并，拆分/合并情况在备注中说明。
- 已交付 = 本次已写出 markdown；待写 = slug 已预留但内容尚未编写，**在内容补齐前不要链接到这些 slug**，否则 `npm run build` 会报 broken links。

## 第 1 章 Orange Pi 4 Pro 的基本特性 → `basics`

| 手册小节 | slug | 完整链接 | 状态 |
| --- | --- | --- | --- |
| 1.1 什么是 Orange Pi 4 Pro / 1.2 用途 / 1.3 为谁设计 | `overview` | `/docs/basics/overview` | 已交付 |
| 1.4 硬件特性 | `hardware-specs` | `/docs/basics/hardware-specs` | 已交付 |
| 1.5 顶层视图和底层视图 / 1.6 接口详情图 | `board-layout` | `/docs/basics/board-layout` | 已交付 |

## 第 2 章 开发板使用介绍 → `getting-started`

| 手册小节 | slug | 完整链接 | 状态 |
| --- | --- | --- | --- |
| 2.1 准备需要的配件 | `accessories` | `/docs/getting-started/accessories` | 已交付 |
| 2.2 下载开发板的镜像和相关的资料 | `download` | `/docs/getting-started/download` | 已交付 |
| 2.3 基于 Windows PC 烧写 Linux 镜像到 TF 卡（含 2.3.1 balenaEtcher、2.3.2 Win32DiskImager） | `flash-linux-windows` | `/docs/getting-started/flash-linux-windows` | 已交付 |
| 2.4 基于 Ubuntu PC 烧写 Linux 镜像到 TF 卡（含 2.5 eMMC、2.6 SPI Flash+NVMe 的跳转说明） | `flash-linux-ubuntu` | `/docs/getting-started/flash-linux-ubuntu` | 已交付 |
| 2.7 烧写 Android 镜像到 TF 卡 | `flash-android-tf` | `/docs/getting-started/flash-android-tf` | 已交付 |
| 2.8 烧写 Android 镜像到 eMMC | `flash-android-emmc` | `/docs/getting-started/flash-android-emmc` | 已交付 |
| 2.9 启动香橙派开发板 | `boot` | `/docs/getting-started/boot` | 已交付 |
| 2.10 调试串口的使用方法（含 2.10.1 连接、2.10.2 Ubuntu、2.10.3 Windows） | `serial-console` | `/docs/getting-started/serial-console` | 已交付 |
| 2.11 使用 40 pin 接口中的 5v 引脚供电说明 | `power-40pin-5v` | `/docs/getting-started/power-40pin-5v` | 已交付 |

## 第 3 章 Debian/Ubuntu Server 和 Xfce 桌面系统使用说明 → `linux-system`（待写）

| 手册小节 | slug | 完整链接 | 状态 |
| --- | --- | --- | --- |
| 3.1 已支持的镜像类型和内核版本 / 3.2 内核驱动适配 / 3.3 命令格式说明 | `image-and-kernel` | `/docs/linux-system/image-and-kernel` | 待写 |
| 3.4 Linux 系统登录说明 | `login` | `/docs/linux-system/login` | 待写 |
| 3.5 板载 LED 灯测试 | `onboard-led` | `/docs/linux-system/onboard-led` | 待写 |
| 3.6 TF 卡 rootfs 分区容量操作 | `resize-rootfs` | `/docs/linux-system/resize-rootfs` | 待写 |
| 3.7 网络连接测试（以太网 / WIFI / 热点 / 静态 IP / 开机自动联网） | `network` | `/docs/linux-system/network` | 待写 |
| 3.8 SSH 远程登录 | `ssh` | `/docs/linux-system/ssh` | 待写 |
| 3.9 ADB 的使用方法 | `adb` | `/docs/linux-system/adb` | 待写 |
| 3.10 HDMI 测试 | `hdmi` | `/docs/linux-system/hdmi` | 待写 |
| 3.11 蓝牙使用方法 | `bluetooth` | `/docs/linux-system/bluetooth` | 待写 |
| 3.12 USB 接口测试 | `usb` | `/docs/linux-system/usb` | 待写 |
| 3.13 音频测试 | `audio` | `/docs/linux-system/audio` | 待写 |
| 3.14 温度传感器 | `thermal` | `/docs/linux-system/thermal` | 待写 |
| 3.15 40 pin 接口引脚说明 | `pinout-40pin` | `/docs/linux-system/pinout-40pin` | 待写 |
| 3.16 安装 wiringOP | `wiringop` | `/docs/linux-system/wiringop` | 待写 |
| 3.17 40pin GPIO、I2C、UART、SPI 和 PWM 测试 | `gpio-40pin` | `/docs/linux-system/gpio-40pin` | 待写 |
| 3.18 wiringOP-Python 的安装使用 | `wiringop-python` | `/docs/linux-system/wiringop-python` | 待写 |
| 3.19 硬件看门狗测试 | `watchdog` | `/docs/linux-system/watchdog` | 待写 |
| 3.20 查看 A733 芯片的 chipid | `chipid` | `/docs/linux-system/chipid` | 待写 |
| 3.21 Python 相关说明 | `python` | `/docs/linux-system/python` | 待写 |
| 3.22 安装 Docker | `docker` | `/docs/linux-system/docker` | 待写 |
| 3.23 Home Assistant 的安装 | `home-assistant` | `/docs/linux-system/home-assistant` | 待写 |
| 3.24 OpenCV 的安装 | `opencv` | `/docs/linux-system/opencv` | 待写 |
| 3.25 宝塔 Linux 面板的安装 | `bt-panel` | `/docs/linux-system/bt-panel` | 待写 |
| 3.26 QT 的安装 | `qt` | `/docs/linux-system/qt` | 待写 |
| 3.27 ROS 安装 | `ros` | `/docs/linux-system/ros` | 待写 |
| 3.28 安装内核头文件 | `kernel-headers` | `/docs/linux-system/kernel-headers` | 待写 |
| 3.29 OV13850 和 IMX219 MIPI 摄像头的使用 | `mipi-camera` | `/docs/linux-system/mipi-camera` | 待写 |
| 3.30 10.1 寸 MIPI LCD 屏幕的使用 | `mipi-lcd` | `/docs/linux-system/mipi-lcd` | 待写 |
| 3.31 Linux 系统支持的部分编程语言测试 | `languages` | `/docs/linux-system/languages` | 待写 |
| 3.32 上传文件到开发板 Linux 系统 | `file-transfer` | `/docs/linux-system/file-transfer` | 待写 |
| 3.33 Debian bullseye 硬解测试 | `hardware-decode` | `/docs/linux-system/hardware-decode` | 待写 |
| 3.34 Debian bullseye GPU 测试 | `gpu` | `/docs/linux-system/gpu` | 待写 |
| 3.35 NPU 的使用说明 | `npu` | `/docs/linux-system/npu` | 待写 |
| 3.36 烧写 linux 镜像到 eMMC | `flash-emmc` | `/docs/linux-system/flash-emmc` | 待写 |
| 3.37 烧写 Linux 镜像到 SPI Flash+NVMe SSD | `flash-spi-nvme` | `/docs/linux-system/flash-spi-nvme` | 待写 |
| 3.38 系统备份脚本 opi-bkimg 的使用 | `opi-bkimg` | `/docs/linux-system/opi-bkimg` | 待写 |
| 3.39 关机和重启开发板 | `shutdown-reboot` | `/docs/linux-system/shutdown-reboot` | 待写 |

## 第 4 章 Linux SDK——orangepi-build 使用说明 → `sdk`（待写）

| 手册小节 | slug | 完整链接 | 状态 |
| --- | --- | --- | --- |
| 4.1 编译系统需求 | `build-requirements` | `/docs/sdk/build-requirements` | 待写 |
| 4.2 获取 linux sdk 的源码 | `get-source` | `/docs/sdk/get-source` | 待写 |
| 4.3 编译 u-boot | `build-uboot` | `/docs/sdk/build-uboot` | 待写 |
| 4.4 编译 linux 内核 | `build-kernel` | `/docs/sdk/build-kernel` | 待写 |
| 4.5 编译 rootfs | `build-rootfs` | `/docs/sdk/build-rootfs` | 待写 |
| 4.6 编译 linux 镜像 | `build-image` | `/docs/sdk/build-image` | 待写 |

## 第 5 章 Android13 系统使用说明 → `android`（待写）

| 手册小节 | slug | 完整链接 | 状态 |
| --- | --- | --- | --- |
| 5.1 已支持的 Android 版本 / 5.2 功能适配情况 | `overview` | `/docs/android/overview` | 待写 |
| 5.3 ADB 的使用方法 | `adb` | `/docs/android/adb` | 待写 |
| 5.4 HDMI 转 VGA 显示测试 | `hdmi-vga` | `/docs/android/hdmi-vga` | 待写 |
| 5.5 WI-FI 的连接方法 | `wifi` | `/docs/android/wifi` | 待写 |
| 5.6 WI-FI hotspot 的使用方法 | `wifi-hotspot` | `/docs/android/wifi-hotspot` | 待写 |
| 5.7 查看以太网口 IP 地址 | `ethernet-ip` | `/docs/android/ethernet-ip` | 待写 |
| 5.8 蓝牙的连接方法 | `bluetooth` | `/docs/android/bluetooth` | 待写 |
| 5.9 10.1 寸 MIPI 屏幕的使用方法 | `mipi-lcd` | `/docs/android/mipi-lcd` | 待写 |
| 5.10 USB 摄像头使用方法 | `usb-camera` | `/docs/android/usb-camera` | 待写 |
| 5.11 Android 系统 ROOT 说明 | `root` | `/docs/android/root` | 待写 |
| 5.12 40 pin 接口 GPIO、UART、SPI 测试 | `gpio-40pin` | `/docs/android/gpio-40pin` | 待写 |

## 第 6 章 Android13 源码的编译方法 → `android-build`（待写）

| 手册小节 | slug | 完整链接 | 状态 |
| --- | --- | --- | --- |
| 6.1 下载 Android 13 的源码 | `get-source` | `/docs/android-build/get-source` | 待写 |
| 6.2 编译 Android 13 的源码 | `build` | `/docs/android-build/build` | 待写 |

## 第 7 章 附录 → `appendix`（待写）

| 手册小节 | slug | 完整链接 | 状态 |
| --- | --- | --- | --- |
| 7.1 用户手册更新历史 | `manual-changelog` | `/docs/appendix/manual-changelog` | 待写 |
| 7.2 镜像更新历史 | `image-changelog` | `/docs/appendix/image-changelog` | 待写 |
