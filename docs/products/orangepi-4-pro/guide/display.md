---
title: 显示与视频输出
description: Orange Pi 4 Pro 的 HDMI 输出、10.1 寸 MIPI LCD 屏幕配置与旋转、HDMI 转 VGA，以及 Debian Bullseye 下的 GPU 加速与视频硬解。
slug: display
sidebar_position: 15
---

# Orange Pi 4 Pro 显示与视频输出

本页说明 HDMI 与 10.1 寸 MIPI LCD 的接线/配置方法，以及 GPU 加速与视频硬件编解码的使用条件。内容整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.10、3.30、3.33、3.34 节。

## 显示接口

| 接口 | 规格 |
| --- | --- |
| HDMI | HDMI TX 2.0，最高支持 4K@60fps |
| MIPI DSI | 1× 4-Lane MIPI-DSI（官方 10.1 寸 MIPI LCD 使用该接口） |
| 视频解码 | 最高 8K@24fps H.265 / VP9 / AVS2（**仅 Debian Bullseye 支持硬解**） |
| 视频编码 | 最高 4K@30fps H.265 / H.264（**仅 Debian Bullseye 支持硬解**） |

## HDMI 输出

1. 使用标准 HDMI 线连接开发板与显示器，并把显示器输入源切到对应 HDMI 口。
2. 上电后若没有画面，先确认供电是否满足 5V/3A（5V/4A 亦可）；供电不足是黑屏与反复重启的常见原因。
3. 仍无画面时，连接[调试串口](/docs/products/orangepi-4-pro/guide/serial-console)查看启动日志，确认系统是否正常启动。

> **笔记本 HDMI 不能当显示器用**：多数笔记本的 HDMI 口只支持输出、不支持 HDMI 输入，不能把开发板的 HDMI 接到笔记本上显示；请使用带 HDMI 输入的显示器或电视。

### HDMI 转 VGA

使用 HDMI 转 VGA 转换器连接 VGA 显示器/电视时，开发板和 Linux 系统**不需要做任何设置**，只要能正常 HDMI 显示即可。若转接后无画面，检查转换器、VGA 线和显示器本身。

排查步骤可对照[启动开发板](/docs/products/orangepi-4-pro/guide/boot)与[常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)。

## 10.1 寸 MIPI LCD 屏幕

### 屏幕与排线组成

官方 10.1 寸 MIPI LCD 套件包含：

- 10.1 寸 MIPI LCD 显示屏 + 触摸屏
- 屏幕转接板 + 31pin 转 40pin 排线
- 30pin MIPI 排线
- 12pin 触摸屏排线

> 屏幕转接板同时兼容 OPi 5 Plus / OPi 5B / OPi 5 / OPi 5 Pro / OPi 5 Max / OPi 4A / OPi 4 Pro，具体接法以屏幕自带转接板说明为准。

### 组装要点

1. 将 12pin 触摸屏排线、31pin 转 40pin 排线、30pin MIPI 排线接到屏幕转接板。**注意排线绝缘面方向：触摸屏排线蓝色绝缘面朝下，另外两根排线绝缘面朝上**，接错会导致无显示或无法触摸。
2. 把转接板放到 MIPI LCD 屏上，用 31pin 转 40pin 排线连接屏幕与转接板。
3. 用 12pin 触摸屏排线连接触摸屏与转接板，注意绝缘面方向。
4. 最后用 30pin MIPI 排线连接到开发板的 **LCD 接口**。

:::warning
**插拔排线前必须先断电**（拔掉 Type-C 电源）。FPC 排线接反或带电插拔可能损坏屏幕或开发板。
:::

### 启用 LCD 配置

Linux 镜像**默认没有打开 MIPI LCD 配置**，需要手动开启：

1. 运行配置工具：

```bash
sudo orangepi-config
```

2. 依次选择 **System → Hardware**，用方向键定位到 **`lcd`**，按空格选中。
3. 选择 `<Save>` 保存 → `<Back>` → `<Reboot>` 重启系统。

也可以不用配置工具，直接编辑 `/boot/orangepiEnv.txt`，加入下面一行：

```text
overlays=lcd
```

检查配置是否生效：

```bash
cat /boot/orangepiEnv.txt | grep "lcd"
# overlays=lcd
```

重启后 LCD 屏幕即会显示系统界面，**默认为竖屏**。

:::note
早期镜像在开启 LCD 配置后可能出现启动卡死，官方在 `1.0.6` 镜像更新记录中已修复「开启 LCD 配置后系统启动卡死问题」。使用 MIPI LCD 或需要 LCD 配置时，建议使用 `1.0.6` 及之后的镜像。
:::

### 服务器版镜像旋转显示方向

服务器版镜像（无桌面环境）可通过内核参数旋转控制台显示方向。编辑 `/boot/orangepiEnv.txt`，在 `overlays=lcd` 后追加一行：

```text
overlays=lcd
extraargs=fbcon=rotate:3
```

`fbcon=rotate:` 后面的数字含义：

| 参数 | 方向 |
| --- | --- |
| `0` | 正常屏（默认竖屏） |
| `1` | 顺时针旋转 90 度 |
| `2` | 翻转 180 度 |
| `3` | 顺时针旋转 270 度 |

修改后重启系统生效。桌面版镜像请在桌面显示设置中调整方向。

## GPU 加速与视频硬解（仅 Debian Bullseye）

:::warning
**目前只有 Debian 11 Bullseye 系统支持 GPU 加速与视频硬解**，Ubuntu Jammy 和 Debian 12 暂不支持。需要使用 PowerVR GPU 加速或 GStreamer 硬件编解码时，请烧录 `Orangepi4pro_1.0.x_debian_bullseye_desktop_xfce_linux5.15.147.7z` 系列镜像。
:::

### 视频硬解测试

官方建议用 Big Buck Bunny 测试视频（[bbb3d.renderfarming.net](http://bbb3d.renderfarming.net/download.html)），在 Debian Bullseye 桌面中打开终端执行：

```bash
gst-play-1.0 bbb_sunflower_1080p_60fps_normal.mp4
```

或者用 GStreamer 管线显式指定硬解：

```bash
gst-launch-1.0 filesrc location=bbb_sunflower_1080p_60fps_normal.mp4 ! qtdemux ! h264parse ! omxh264dec ! xvimagesink
```

播放时另开终端执行 `top`，如果 CPU 占用较低，说明正在使用硬件解码。

### GPU 测试

在 Debian Bullseye **桌面**中打开终端运行 `glmark2-es2`（OpenGL ES 2.0 基准测试）：

```bash
LD_LIBRARY_PATH=/usr/local/lib glmark2-es2
# 或离屏测试
LD_LIBRARY_PATH=/usr/local/lib glmark2-es2 --off-screen
```

## 视频能力说明

8K/4K 视频编解码能力指硬件 VPU 支持的格式与帧率上限，实际播放效果还取决于系统镜像、播放器、内存容量与显示器能力。参数以[硬件规格](/docs/products/orangepi-4-pro/basics/hardware-specs)与官方手册为准。

## 下一步

- [音频输出与录音](/docs/products/orangepi-4-pro/guide/audio)
- [MIPI 摄像头（OV13850 / IMX219）](/docs/products/orangepi-4-pro/guide/camera)
- [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio)（LCD 配置同样在 `orangepi-config` 的 Hardware 中开启）
- [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)
- [硬件规格](/docs/products/orangepi-4-pro/basics/hardware-specs)
