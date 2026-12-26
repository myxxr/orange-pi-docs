---
title: 常见问题 FAQ
description: Orange Pi 4 Pro 启动、显示、烧录、网络与 GPIO 常见问题排查。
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

- 先核对《Orange Pi 4 Pro 用户手册 v1.4》第 3.15 节的 40Pin 引脚定义,**不要套用其他型号的引脚表**。
- 确认电平、供电与共地;不要用 GPIO 直接驱动大电流负载。
- 详见[GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio)。

:::note
仍无法解决时,请携带型号(Orange Pi 4 Pro)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
