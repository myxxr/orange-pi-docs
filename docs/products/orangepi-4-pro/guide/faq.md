---
title: 常见问题 FAQ
description: Orange Pi 4 Pro 启动、显示、烧录、网络、GPIO、摄像头、GPU 硬解与 Android 常见问题排查。
slug: faq
sidebar_position: 19
---

# Orange Pi 4 Pro 常见问题 FAQ

以下问题针对 Orange Pi 4 Pro(全志 A733)。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后 HDMI 无画面

1. 确认电源为 **Type-C 5V/3A(5V/4A 亦可)**,不要用高于 5V 的电源或电脑 USB 口供电。
2. 确认显示器输入源正确、HDMI 线连接牢固。
3. 确认 TF 卡已成功烧录 Linux 镜像,且镜像文件名中的型号为 `Orangepi4pro`。
4. 连接[调试串口](/docs/products/orangepi-4-pro/guide/serial-console)(波特率 115200)查看启动日志,定位卡在哪一步。

## 启动过程中反复重启

多数是供电问题:更换 5V/3A 电源与品质良好的 Type-C 线;不要使用 PD 充电器(不支持 PD 协商)或电脑 USB 口。外接设备较多时更需要足功率电源。也可参考[供电方式](/docs/products/orangepi-4-pro/guide/power)。

## 烧录后无法启动 / 卡在启动画面

- 确认 TF 卡为 8GB 以上 Class 10 及以上品牌卡,换一张卡重试。
- 重新烧录并确认镜像校验通过,参考[镜像烧录总览](/docs/products/orangepi-4-pro/guide/flashing)。
- 确认没有把 Android 镜像当作 Linux 镜像用错烧录工具。

## PhoenixCard 报错 / Android 烧录失败

- PhoenixCard 版本必须为 **4.2.8**,且只能在 Windows 下运行。
- Windows 需安装 **Microsoft Visual C++ 2008 Redistributable - x86**,否则格式化/烧录会报错。
- Windows 中 TF 卡只显示一个 128MB 分区(或弹出多个分区)是 Android 分区结构的正常现象,不代表烧录失败。
- 烧录到 eMMC 时「制作卡的种类」必须选**量产卡**,选成启动卡不会触发 eMMC 写入。

## eMMC 烧录流程结束后如何处理

Android 量产卡烧录 eMMC 完成后,开发板会自动关机、指示灯熄灭;此时拔掉 TF 卡再重新上电,即可从 eMMC 启动。烧录过程中不要断电或拔卡。

## 如何登录?默认密码是什么?

官方 Linux 镜像默认账号为 `orangepi` / `orangepi`(root 密码同为 `orangepi`)。首次登录后立即修改密码,详见[首次登录与初始设置](/docs/products/orangepi-4-pro/guide/login)。

## 串口没有输出或乱码

- 确认使用 **3.3V** USB 转 TTL 模块,接线为 GND↔GND、RX↔TX、TX↔RX。
- 确认端口参数:波特率 **115200**、流控 None。
- 交换 TX/RX 再试一次。详见[调试串口](/docs/products/orangepi-4-pro/guide/serial-console)。

## 连不上网络 / 找不到 Wi-Fi

- 有线:`ip a` 确认是否获取到 IP,`nmcli device status` 查看网卡状态。
- 无线:确认无线未被 `rfkill` 禁用,`nmcli dev wifi` 扫描并按提示连接。
- 详见[网络配置](/docs/products/orangepi-4-pro/guide/network)与[无线与蓝牙](/docs/products/orangepi-4-pro/guide/wireless)。

## GPIO 接上外设没有反应

- 先核对[GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio)中的 40Pin 引脚定义（以上面官方引脚图为准），**不要套用其他型号的引脚表**。
- 40Pin 的 SPI、I2C、UART、PWM **默认关闭**，需要先在 `sudo orangepi-config` → System → Hardware 中勾选对应项目，保存并重启。
- 确认电平（GPIO 为 3.3V）、供电与共地；不要用 GPIO 直接驱动大电流负载。
- 测试命令见[WiringOP 与 40Pin 外设测试](/docs/products/orangepi-4-pro/guide/wiringop)。

## 怎么把系统装进 eMMC 或 NVMe？

先烧好 TF 卡并从 TF 卡启动 Linux，然后在开发板上运行 `sudo nand-sata-install`：选 `2` 写入 eMMC，或选 `4` 把系统写入 NVMe 并把 bootloader 写入 SPI Flash。从 NVMe 启动的完整步骤见[从 NVMe 硬盘启动系统](/docs/products/orangepi-4-pro/guide/boot-from-nvme)，eMMC 与 NVMe 写入细节见[烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme)。注意 TF 卡启动优先级高于 eMMC，写完要拔掉 TF 卡再上电。

## Debian 12 下 `ip a s eth0` 找不到网卡

Debian Bookworm 的有线网卡名是 `end0` 而不是 `eth0`，请改用 `ip a s end0`。

## GPU 加速 / 视频硬解用不了

目前**只有 Debian 11 Bullseye 桌面版**支持 GPU 加速与 GStreamer 硬件编解码，Ubuntu 22.04 和 Debian 12 暂不支持。需要硬解请烧录 `debian_bullseye_desktop_xfce` 镜像，测试方法见[显示与视频输出](/docs/products/orangepi-4-pro/guide/display)。

## 10.1 寸 MIPI LCD 不显示或打开后卡死

- LCD 默认未启用，需在 `orangepi-config` → System → Hardware 勾选 `lcd` 或向 `/boot/orangepiEnv.txt` 加入 `overlays=lcd` 后重启。
- 早期镜像开启 LCD 配置后可能卡死，官方在 `1.0.6` 镜像中已修复，请使用较新镜像。
- 检查 FPC 排线绝缘面方向（触摸屏排线蓝色绝缘面朝下，其余两根朝上），详见[显示与视频输出](/docs/products/orangepi-4-pro/guide/display)。

## MIPI 摄像头打不开或画面异常

- 目前官方适配 OV13850 与 IMX219，**CAM1 / CAM2 驱动 OK 但 3A 未适配**（无自动对焦/自动曝光）。
- 使用 `1.0.6` 及之后镜像，并按[摄像头文档](/docs/products/orangepi-4-pro/guide/camera)加载 `vin_v4l2` 后检查 `/dev/video*` 节点。
- Android 下 CAM2 拍照花屏属官方适配表已知现象（录像正常）。

## NVMe 启动失败

官方说明 SPI Flash + NVMe 启动目前仅在樊想、广存 SSD 上测试确认可用，其他品牌可能有兼容性问题；请使用较新的镜像（`1.0.6` 起解决了部分金士顿 NVMe 的启动问题）并确认已把 bootloader 写入 SPI Flash。

## Android 没有声音 / 摄像头花屏

Android 13 下耳机音频、板载 MIC、喇叭暂不支持（仅 HDMI 音频可用），CAM2 拍照花屏但录像正常。需要完整外设支持请使用 Linux 镜像，详见 [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)。

## 板载红绿灯代表什么？

红灯通电即常亮（硬件控制，无法软件关闭）；绿灯内核启动后闪烁（软件控制），一般表示系统已正常启动。绿灯可用 `/sys/class/leds/status_led/trigger` 改为常亮或停止闪烁，详见[板载 LED、温度传感器与系统信息](/docs/products/orangepi-4-pro/guide/hardware-monitor)。

:::note
仍无法解决时,请携带型号(Orange Pi 4 Pro)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
