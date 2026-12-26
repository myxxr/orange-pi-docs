---
title: 快速上手
description: Orange Pi AIpro 8T 的配件、拨码设置、首次启动与默认账号。
slug: quick-start
sidebar_position: 1
---

# 快速上手

Orange Pi AIpro 8T 采用昇腾方案，启动方式与普通 5V 树莓派类开发板有显著不同：它需要 **20V PD 电源**，且通过背面两个拨码开关选择启动介质。本文依据官方用户手册整理。

## 准备配件

| 配件 | 要求 |
| --- | --- |
| 电源 | **Type-C PD 20V，标准 65W** 电源适配器（不是 5V 电源） |
| TF 卡 | 32GB 或以上，Class 10 及以上；官方推荐 64GB 或以上品牌卡（如闪迪） |
| 显示器 | HDMI 线 + 显示器（接 **HDMI0** 主屏接口） |
| USB 键鼠 | USB 接口键鼠 |
| 网线（可选） | 千兆网口 |
| 串口数据线（可选） | 一根普通 **Micro USB** 数据线即可查看串口日志（板载 CH343P） |

## 设置启动拨码开关

开发板背面的 **BOOT1、BOOT2** 拨码开关决定启动设备：

| BOOT1 | BOOT2 | 启动设备 |
| --- | --- | --- |
| 左 | 左 | 未使用 |
| 右 | 左 | SATA SSD 和 NVMe SSD |
| 左 | 右 | eMMC |
| 右 | 右 | TF 卡 |

:::warning
**切换拨码后必须断电重上电**：修改拨码开关位置后，必须拔掉 Type-C 电源重新插入才能生效；按复位（RESET）键不会重新加载拨码配置。
:::

## 烧录并启动 TF 卡

1. 在 Windows 上用 Win32Diskimager 或 balenaEtcher 将镜像写入 TF 卡（详见[镜像烧录](/docs/products/orangepi-aipro-8t/guide/flashing)）。
2. 将两个拨码开关拨到 **TF 卡启动（右、右）**。
3. 插入 TF 卡，HDMI 线接 **HDMI0** 接口与显示器。
4. 接上 USB 键鼠与网线。
5. 接入 **20V PD-65W** Type-C 电源并打开电源开关，稍等片刻显示器出现 Linux 登录界面。

## 默认账号与密码

昇腾 AIpro 官方镜像的默认账号与普通 Orange Pi 不同：

| 账号 | 密码 |
| --- | --- |
| `root` | `Mind@123` |
| `HwHiAiUser` | `Mind@123` |

:::warning
**首次登录请修改默认密码**。忘记 `Mind@123` 时不要套用其他型号的 `orangepi` 密码。串口或终端输入密码时屏幕不回显字符，输完回车即可。
:::

## 指示灯状态

板载两个绿色 LED：
- **靠近关机按键的绿灯**：电源指示灯（硬件控制），接入 Type-C 电源上电后点亮。
- **MIPI LCD 和 CAMERA0 之间的绿灯**：由 `GPIO4_19` 控制，Linux 系统默认在 DTS 中将其点亮，可作为硬盘指示灯或自定义用途；看到它亮说明 Linux 内核已启动。
