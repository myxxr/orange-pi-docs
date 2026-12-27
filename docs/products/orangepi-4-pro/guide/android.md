---
title: Android 13 使用说明
description: Orange Pi 4 Pro 的 Android 13 镜像、功能适配情况、ADB 调试、Wi-Fi 与热点、ROOT、40Pin 测试和摄像头/LCD 使用说明。
slug: android
sidebar_position: 29
---

# Android 13 使用说明

Orange Pi 4 Pro 提供 **Android 13**（内核 Linux 5.15）镜像，适合做安卓盒子、平板、游戏机或安卓应用开发。本页汇总 Android 13 的镜像信息、功能适配情况、ADB、常用设置与 40Pin 测试方法，内容整理自《Orange Pi 4 Pro 用户手册 v1.4》第 5 章。

## 镜像与烧录

官方 Android 13 镜像文件名示例：

- `OrangePi4Pro_A733_Android13_v1.0.0.tar.gz`
- `OrangePi4Pro_A733_Android13_lcd_v1.0.0.tar.gz`（带 MIPI LCD 配置的版本）

下载入口见[下载镜像与资料](/docs/products/orangepi-4-pro/guide/download)。Android 镜像的烧录方式与 Linux 不同：

- 烧到 TF 卡：[烧写 Android 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-android-tf)（PhoenixCard 4.2.8，选「启动卡」）
- 烧到 eMMC：[烧写 Android 镜像到 eMMC](/docs/products/orangepi-4-pro/guide/flash-android-emmc)（PhoenixCard 4.2.8，选「量产卡」）

## 功能适配情况

根据官方手册的 Android 13 适配表：

| 功能 | 状态 | 功能 | 状态 |
| --- | --- | --- | --- |
| HDMI 视频 | OK | TF 卡启动 | OK |
| HDMI 音频 | OK | eMMC | OK |
| USB 3.0 × 1 | OK | NVMe SSD 识别 | OK |
| USB 2.0 × 3 | OK | 千兆网卡 | OK |
| Wi-Fi | OK | 蓝牙 | OK |
| 耳机音频 | **NO** | 板载 MIC | **NO** |
| 喇叭 | **NO** | LCD 屏幕 | OK |
| 摄像头 CAM1 | OK | 摄像头 CAM2 | 拍照花屏，录像正常 |
| LED 灯 | OK | GPU | OK |
| 电源键 | OK | 温度传感器 | OK |
| 40Pin GPIO | OK | 40Pin I2C / SPI / UART / PWM | OK |

:::warning
Android 13 下**耳机音频、板载 MIC、喇叭暂不支持**（仅 HDMI 音频可用）；**CAM2 拍照会花屏但录像正常**。需要完整的外设支持（GPIO 编程、音频、摄像头调试、NPU 等）建议使用 Linux 镜像。
:::

## ADB 调试

开发板有 4 个 USB 接口，其中蓝色的 USB 接口既支持 Host 模式也支持 Device 模式（其余 3 个只支持 Host）。该接口**默认为 Host 模式**，使用 ADB 前需要手动切到 Device 模式。

### 切换 USB OTG 模式

1. 打开 **Settings → About tablet**，连续点击 **Build number** 直到提示 `You are now a developer!`。
2. 返回上一级进入 **System → Developer options**。
3. 找到 **USB OTG Mode Switch**：**打开**为 Device 模式，**关闭**为 Host 模式。

### 用数据线连接 ADB

1. 使用一根品质良好的 USB 2.0 公对公数据线连接开发板与 Ubuntu 电脑，并把开发板切到 Device 模式。
2. 电脑安装 adb 并查看设备：

```bash
sudo apt-get update
sudo apt-get install -y adb
adb devices
# List of devices attached
# 4c00146473c28651dd0  device
adb shell
# a733-demo:/ #
```

### 网络 ADB

确保开发板已连上有线或无线网络并记下 IP 地址：

```bash
# 在开发板串口/终端中确认或设置端口
getprop | grep "adb.tcp"
# [service.adb.tcp.port]: [5555]

setprop service.adb.tcp.port 5555
stop adbd
start adbd

# 在 Ubuntu 电脑上连接
adb connect 192.168.1.xxx:5555
adb devices
adb shell
```

## 常用设置

### 连接 Wi-Fi

**Settings → Network & Internet → Internet**，打开 WLAN，在 **Available networks** 中选择热点并输入密码（可用鼠标点击屏幕虚拟键盘的回车）。

### Wi-Fi 热点

先确保以太网口插好网线并能上网，然后进入 **Settings → Network & Internet → Hotspot & tethering** 打开热点。

### ROOT 说明

Orange Pi 发布的 Android 13 系统**已经 ROOT**。可从官方工具中下载 `rootcheck.apk`，用 `adb install rootcheck.apk` 安装后打开，点击 **CHECK NOW** 检查 ROOT 状态。

### HDMI 转 VGA

使用 HDMI 转 VGA 转换器时，开发板和 Android 系统都不需要做任何设置；无显示时检查转换器、VGA 线和显示器即可。

### 10.1 寸 MIPI 屏幕与 USB 摄像头

- **10.1 寸 MIPI LCD**：Android 13 支持，可配合 `lcd` 版镜像使用，具体以官方手册第 5.9 节为准。
- **USB（UVC）摄像头**：插入后在 `/dev/video*` 生成节点；从官方工具下载 `usbcamera.apk`，执行 `adb install usbcamera.apk` 安装并打开即可预览。
- **MIPI 摄像头**：CAM1 正常；CAM2 拍照花屏、录像正常，详见 [MIPI 摄像头](/docs/products/orangepi-4-pro/guide/camera)。

## 40Pin 接口测试（wiringOP APP）

Android 13 中可用桌面上的 **wiringOP APP** 测试 40Pin：

- **GPIO_TEST**：左侧两排 CheckBox 与 40Pin 一一对应，勾选为 OUT 模式高电平，取消勾选为低电平；**GPIO READALL** 查看 wPi 号、模式和电平；**BLINK ALL GPIO** 让所有引脚不断翻转。
- **UART_TEST**：Android 默认打开了 UART7 与 UART8，设备节点为 `/dev/ttyAS7`、`/dev/ttyAS8`。选择节点、填写波特率后点击 OPEN，短接对应 TX/RX 后发送即可收到回显。
- **SPI_TEST**：可用的 SPI 为 **SPI3**（`/dev/spidev3.0`）；板载 SPI Flash 接在 SPI0 上，Android 默认也已打开 SPI0，可直接用于测试。

更完整的引脚定义见 [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio)。

## 编译 Android 13 源码

Android 13 源码的下载、环境准备与编译步骤见[源码编译：Linux SDK 与 Android 13](/docs/products/orangepi-4-pro/guide/sdk-build)。

## 下一步

- [源码编译：Linux SDK 与 Android 13](/docs/products/orangepi-4-pro/guide/sdk-build)
- [多媒体：10.1 寸 MIPI LCD 与 GPU 硬解](/docs/products/orangepi-4-pro/guide/display)
- [MIPI 摄像头（OV13850 / IMX219）](/docs/products/orangepi-4-pro/guide/camera)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
