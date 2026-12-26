---
title: 内核与系统 · 收录说明
slug: overview
description: 社区内核移植、主线 Linux 适配、内核编译与定制镜像类教程的收录范围与当前目录。
sidebar_position: 1
---

# 内核与系统 · 收录说明

本分类收录与 Linux 内核、启动链路、设备树和系统镜像相关的社区进阶方案，例如：

- 将原厂 BSP 内核（如全志 6.6、瑞芯微 5.10）替换/移植为上游主线内核
- 自行编译 U-Boot / 内核 / 模块，裁剪或开启特定驱动
- 设备树（DTS/DTB）调试、外设驱动点亮、定制 Debian/Ubuntu 镜像

:::warning
内核与启动项属于高风险区。测试新内核时优先使用旁路引导（不修改默认启动配置），并准备调试串口。
:::

## 已收录教程

- [Orange Pi 4 Pro 移植主线 Linux 7.3.6（GPU/NPU/HDMI 全打通）](/docs/community-guides/kernel/4pro-mainline-7-3) — 社区作者「侧身抱葱」开源方案，旁路安装 + 主线 PowerVR/VIP9000 支持。

有同类好作品欢迎通过[社区折腾总览页](/docs/community-guides)末尾的方式投稿。
