---
title: 快速上手
description: Orange Pi 4 Pro 从配件准备、下载镜像、烧录 TF 卡到首次启动与登录的一站式上手流程。
slug: quick-start
sidebar_position: 0
---

# Orange Pi 4 Pro 快速上手

本文把「拿到板子到进入系统」串成一条最短路径。完整参数见[硬件规格](/docs/products/orangepi-4-pro/basics/hardware-specs)。

## 准备配件

| 配件 | 要求 |
| --- | --- |
| TF 卡 | 最小 8GB,Class 10 及以上;建议品牌卡 |
| 电源 | Type-C **5V/3A**(5V/4A 亦可),不支持 PD 协商 |
| 显示器与线材 | HDMI 线 + HDMI 显示器;也可使用 MIPI DSI 屏幕 |
| USB 键鼠 | 标准 USB 接口即可 |
| 网线 | 可选,板载千兆网口 |
| USB 转 TTL(可选) | 3.3V 电平,用于查看启动 Log |
| USB 2.0 公对公线(可选) | 用于烧录 eMMC 等操作 |

详细清单与选购注意见[准备需要的配件](/docs/products/orangepi-4-pro/guide/accessories)。

## 下载镜像与资料

到官网 Orange Pi 4 Pro 的资料下载页获取镜像、用户手册、原理图与官方工具,入口见[下载镜像与资料](/docs/products/orangepi-4-pro/guide/download)。**镜像型号名必须为 `Orangepi4pro`**,Linux 镜像适用于 Ubuntu / Debian。

## 烧录到 TF 卡

1. 用读卡器把 TF 卡接到电脑。
2. 打开 balenaEtcher(或 Windows 下使用 Win32Diskimager),选择已解压的 `.img` 镜像。
3. 选择目标磁盘为 TF 卡,确认盘符无误后开始烧录。
4. 等待写入与校验完成,安全弹出 TF 卡。

:::warning
烧录会完整覆盖 TF 卡。请确认选中的是 TF 卡而不是电脑硬盘;Android 镜像不能用 balenaEtcher 烧录。各平台详细步骤见[Windows 下烧录](/docs/products/orangepi-4-pro/guide/flash-linux-windows)与[Ubuntu 下烧录](/docs/products/orangepi-4-pro/guide/flash-linux-ubuntu)。
:::

## 首次启动

1. 把烧好的 TF 卡插入 TF 卡槽(已写入 eMMC 时可不插 TF 卡)。
2. 用 HDMI 线连接显示器。
3. 接上 USB 键鼠,插上网线。
4. 接入 Type-C 电源并上电。
5. 等待启动完成;无画面时连接[调试串口](/docs/products/orangepi-4-pro/guide/serial-console)查看启动日志。

完整步骤与排查表见[启动开发板](/docs/products/orangepi-4-pro/guide/boot)。

:::warning
**只使用 5V 电源**:Orange Pi 4 Pro 的 Type-C 供电口不支持 PD 协商。不要接入高于 5V 的适配器,也不要用电脑 USB 口供电,否则可能损坏开发板或无法稳定启动。
:::

## 登录系统

Orange Pi 官方 Linux 镜像的默认账号:

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

首次登录后请立即用 `passwd` 修改默认密码。更多设置(时区、SSH、重启)见[首次登录与初始设置](/docs/products/orangepi-4-pro/guide/login)。

## 板载按键

| 按键 | 数量 | 说明 |
| --- | --- | --- |
| BOOT | 1 | 启动模式相关,具体操作以官方手册为准 |
| RESET | 1 | 复位 |
| PWRON | 1 | 开关机 |

## 下一步

- [镜像烧录总览（TF / eMMC / NVMe / Android）](/docs/products/orangepi-4-pro/guide/flashing)
- [烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme)
- [从 NVMe 硬盘启动系统](/docs/products/orangepi-4-pro/guide/boot-from-nvme)
- [网络配置](/docs/products/orangepi-4-pro/guide/network)与[无线与蓝牙](/docs/products/orangepi-4-pro/guide/wireless)
- [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio)与 [WiringOP 外设测试](/docs/products/orangepi-4-pro/guide/wiringop)
- [显示与视频输出](/docs/products/orangepi-4-pro/guide/display)（10.1 寸 MIPI LCD / GPU 硬解）
- [音频输出与录音](/docs/products/orangepi-4-pro/guide/audio)与 [MIPI 摄像头](/docs/products/orangepi-4-pro/guide/camera)
- [NPU 使用](/docs/products/orangepi-4-pro/guide/npu)、[Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)与[源码编译](/docs/products/orangepi-4-pro/guide/sdk-build)
- [供电方式](/docs/products/orangepi-4-pro/guide/power)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
