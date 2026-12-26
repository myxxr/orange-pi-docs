---
title: 快速上手
description: Kunpeng Pro 的配件、拨码设置、首次启动、默认账号与网络静态 IP 提示。
slug: quick-start
sidebar_position: 1
---

# 快速上手

Kunpeng Pro 运行 **openEuler** 系统，账号体系、默认 IP 和烧录方式都与 Orange Pi 5 等 Debian/Ubuntu 板不同。本文依据官方用户手册整理。

## 准备配件

| 配件 | 要求 |
| --- | --- |
| 电源 | **Type-C PD 20V，标准 65W** 电源适配器 |
| TF 卡 | 32GB 或以上 Class 10 品牌卡（官方推荐 64GB 及以上） |
| 显示器 | HDMI 线 + 显示器（接 **HDMI0**，手册指出目前 Linux 桌面仅 HDMI0 支持显示，HDMI1 桌面功能待软件更新） |
| USB 键鼠 | 建议 USB3.0 键鼠（板载 Type-C HOST 不支持 USB2.0） |
| 网线（可选） | 千兆网口（注意 openEuler 默认静态 IP） |
| Micro USB 线（可选） | 用于串口调试（板载 CH343P） |

## 设置两个拨码开关（BOOT1 / BOOT2）

拨码开关位于板背/板内（以丝印 `BOOT1`、`BOOT2` 为准）：

| BOOT1 | BOOT2 | 启动设备 |
| --- | --- | --- |
| 左 | 左 | 未使用 |
| 右 | 左 | SATA SSD 和 NVMe SSD |
| 左 | 右 | eMMC |
| 右 | 右 | TF 卡 |

改完拨码后必须**拔掉电源重新插入**才能生效，按复位键无效。

## 启动步骤

1. 将烧录好 openEuler 镜像的 TF 卡、eMMC 模块或 SSD 安装到位。
2. 拨好启动拨码开关。
3. 显示器 HDMI 线接到 **HDMI0** 接口。
4. 接上 USB 键鼠与网线。
5. 接入 **20V PD-65W** Type-C 电源并上电，稍等进入登录界面。

## 默认账号与密码

openEuler 官方镜像的账号如下：

| 账号 | 密码 |
| --- | --- |
| `root` | `openEuler` |
| `openEuler` | `openEuler` |

输入密码时终端无回显，输完回车即可。

## 特别注意：默认网口静态 IP

手册网络测试章节指出：**最新版本 openEuler 镜像默认给以太网口设置了静态 IP 地址 `192.168.10.8`**（子网掩码 `255.255.255.0`）！

- 如果你的局域网网段不是 `192.168.10.x`，直接插网线可能无法从路由器访问它，需要先接显示器或串口进系统改 IP（见[网络与远程登录](/docs/products/orangepi-kunpeng/guide/network)）。
- 上电两个绿灯说明：靠近关机键的电源灯常亮；MIPI LCD 与 CAMERA0 之间的绿灯点亮代表 Linux 内核已启动。
