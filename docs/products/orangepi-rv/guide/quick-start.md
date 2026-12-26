---
title: 快速上手
description: RV 的配件准备、长按电源键启动方法与默认登录账号。
slug: quick-start
sidebar_position: 1
---

# 快速上手

Orange Pi RV 的启动习惯与多数开发板不同：**插入电源后它处于待机通电状态，必须长按板边电源键才会开机**。第一次使用的用户常误以为板子坏了。

## 准备配件

| 配件 | 要求 |
| --- | --- |
| TF 卡（或 NVMe SSD） | 8GB 及以上 Class 10 TF 卡；若使用 NVMe SSD 则确保已写入系统 |
| 电源 | Type-C **5V/4A** 适配器（不支持高于 5V 的电源） |
| 显示器 | HDMI 线 + 显示器（或配套 MIPI DSI 屏） |
| USB 键鼠 | USB 接口鼠标键盘（4 个 USB3.0 口） |
| 网线（可选） | 千兆网口 |
| 串口模块（可选） | 3.3V USB 转 TTL 模块（3Pin 调试串口，115200） |

## 启动步骤

1. 插入烧好 RV 镜像的 TF 卡（若 NVMe SSD 已烧好镜像，可不插 TF 卡，确保 NVMe SSD 安装到位）。
2. 用 HDMI 线连接显示器和开发板（也可连接 MIPI DSI 屏）。
3. 接上 USB 键盘和鼠标，插上网线。
4. 接入 **5V/4A** Type-C 电源适配器并打开插座开关。
5. **长按开发板侧边的电源按键开机**。

:::note
**启动指示灯判断**：接通电源后，若红色 LED 常亮表示电源已接通；**长按开机键后绿灯闪烁**，表示系统正在启动或已经运行，此时显示器或 MIPI 屏就能看到启动画面。
:::

如果红灯不亮，请检查电源供电是否异常；若红灯常亮过了几分钟绿灯仍未闪烁，请接[调试串口](/docs/products/orangepi-rv/guide/serial-console)查看日志，排查 TF 卡接触不良或系统损坏。

## 默认账号

Debian / 官方 Linux 镜像默认账号：

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

输入密码时终端不回显，输完回车即可。首次登录后请立即执行 `passwd` 修改密码。

## 提示符中的主机名

手册示例中 RV 的终端提示符类似 `orangepi@orangepirv:~$`，主机名为 `orangepirv`。
