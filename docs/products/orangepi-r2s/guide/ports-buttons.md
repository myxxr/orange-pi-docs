---
title: 接口、按键与存储
description: R2S 的 USB 接口分工、TF 卡转接口、MASKROM 按键与存储说明。
slug: ports-buttons
sidebar_position: 5
---

# 接口、按键与存储

本页梳理 R2S 各物理接口的实际用途，特别是两个 USB 口不能混用这一点。

## USB 接口分工

| USB 接口 | 用途 |
| --- | --- |
| **USB 3.0 ×1** | 正常外接 USB 设备（如 U 盘、移动硬盘扩展存储） |
| **USB 2.0 ×1** | 除可接 USB 设备外，官方参数表与手册明确说明此口**可用于软件升级及烧录软件**（配合 KyDevTool 公对公线刷 eMMC） |

刷机时务必将 USB2.0 公对公数据线插在 **USB2.0 接口**上，不要插到 USB3.0 口，否则 KyDevTool 可能识别不到 MaskROM 设备。

## TF 卡与 eMMC 存储

- **板载 eMMC（8GB）**：固定在主板上的存储芯片，出厂已预装 OpenWrt 系统。容量为 8GB，安装大型软件包或多插件前请注意剩余空间（可用 `df -h` 查看）。
- **TF 卡转接口**：板上的 TF 接口通过转接方式使用 TF 卡。使用 TF 卡启动前请用 balenaEtcher 烧好对应镜像；当 TF 卡与 eMMC 都有系统时，注意固件的启动优先级，若开机进了旧系统可先拔掉 TF 卡测试 eMMC 是否正常。

## 按键：MASKROM

R2S 板载一枚实体按键为 **MASKROM 键**（不像普通平板开发板那样提供 RESET 和电源按键）：
- **正常开机**：不需要按任何按键，接通 5V/3A Type-C 电源即启动。
- **进入 MaskROM 刷机模式**：在开发板未接电源时，用 USB2.0 公对公线连好电脑，按住 MASKROM 键再接入电源，使芯片进入底层烧录模式供 KyDevTool 识别。

## 外接 USB 存储扩容

对于 OpenWrt 软路由用户，8GB eMMC 空间较小，可通过板载 USB3.0 口外接 U 盘或 USB 移动硬盘存放数据（OpenWrt 下需自行挂载分区或配置扩展 overlay，操作前请备份数据）。
