---
title: 常见问题 FAQ
description: Orange Pi 3B 启动、显示、烧录、网络、串口与 GPIO 常见问题排查。
slug: faq
sidebar_position: 14
---

# Orange Pi 3B 常见问题 FAQ

以下问题针对 Orange Pi 3B(RK3566)。通用问题见[常见问题 FAQ](/docs/reference/faq)。

## 上电后 HDMI 无画面

1. 确认使用 **Type-C 5V/3A** 电源,不要用电脑 USB 口供电。
2. 确认显示器输入源与 HDMI 线连接正确。
3. 确认 TF 卡已烧录且镜像匹配 Orange Pi 3B(不要用 3 Plus 的镜像)。
4. 连接[调试串口](/docs/products/orangepi-3b/guide/serial-console)(1500000)查看启动日志。

## 启动反复重启

多为供电不足:更换 5V/3A 电源与 Type-C 线。详见[供电方式](/docs/products/orangepi-3b/guide/power)。

## 串口没有输出或乱码

- 使用 3.3V USB 转 TTL 模块,官方建议 **CH340**,不建议 CP2102 / PL2303。
- 波特率 **1500000**,流控 None。
- 接线:GND↔GND、RX↔TX、TX↔RX;可交换 TX/RX 再试。

## eMMC / NVMe 怎么烧录?

- **eMMC**:官方手册提供 RKDevTool 与 dd 两种写入方式。
- **M.2 NVMe / SATA SSD**:M.2 M-KEY(可选)需确认支持 SATA3 或 PCIe 2.0 NVMe,使用对应烧录流程。
- **Android 11**:可通过 USB2.0 烧录口或 SDDiskTool 写入 TF 卡;也可写入 eMMC / SPI Flash + NVMe。
详见[镜像烧录](/docs/products/orangepi-3b/guide/flashing)。

## 指示灯代表什么?

- **红灯**:上电后常亮(硬件控制)。
- **绿灯**:内核启动后闪烁(软件控制)。
- **PCIe 指示灯**:PCIe 有数据传输时闪烁。

## 找不到 Wi-Fi?

Orange Pi 3B 板载 Wi-Fi 5 + 蓝牙 5.0。先执行 `nmcli device status` 与 `rfkill list` 确认设备未被禁用;详见[无线与蓝牙](/docs/products/orangepi-3b/guide/wireless)。

## 40Pin 接外设没反应?

- 必须使用 Orange Pi 3B 官方 40Pin 引脚图与复用表,不要套用树莓派或其他 Orange Pi 型号。
- GPIO 为 3.3V 逻辑,不要把 5V 直接接到 GPIO;接线前断电。
- 使用 wiringOP 时需 `next` 分支(官方手册);详见[GPIO 与排针](/docs/products/orangepi-3b/guide/gpio)。

## 默认密码是什么?

官方 Linux 镜像默认 `orangepi / orangepi`、`root / orangepi`。首次登录后请立即修改,详见[首次登录与初始设置](/docs/products/orangepi-3b/guide/login)。

:::note
仍无法解决时,请携带型号(Orange Pi 3B)、镜像文件名、接线方式、现象与串口日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
