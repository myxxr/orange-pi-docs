---
title: 启动开发板
description: Orange Pi 4 Pro 首次上电的完整接线与供电步骤，以及供电不足导致反复重启的排查方法。
slug: boot
sidebar_position: 7
---

# 启动开发板

本文解决「烧录完成后怎么把板子点亮」这一步。按下面的顺序接线并上电，正常情况下 HDMI 显示器会直接出现系统启动画面。

## 接线与上电步骤

1. 将烧录好镜像的 TF 卡插入香橙派开发板的 TF 卡插槽中。
2. 开发板有 HDMI 接口，可以通过 HDMI 转 HDMI 连接线把开发板连接到电视或者 HDMI 显示器。如果有购买 LCD 屏幕，也可以使用 LCD 屏幕来显示开发板的系统界面。
3. 接上 USB 鼠标和键盘，用于控制香橙派开发板。
4. 开发板有以太网口，可以插入网线用来上网。
5. 连接一个 5V/3A（5V/4A 的也可以）的 USB TypeC 接口的高品质的电源适配器。
6. 然后打开电源适配器的开关，如果一切正常，此时 HDMI 显示器就能看到系统的启动画面了。
7. 如果想通过调试串口查看系统的输出信息，请使用串口线将开发板连接到电脑，串口的连接方法请参看[调试串口的使用方法](/docs/products/orangepi-4-pro/guide/serial-console)。

## 供电注意事项

:::danger
切记不要插入电压输出大于 5V 的电源适配器，会烧坏开发板。请使用 5V/3A 或 5V/4A 的 USB Type-C 电源适配器。
:::

系统上电启动过程中很多不稳定的现象基本都是供电有问题导致的，所以一个靠谱的电源适配器很重要。如果启动过程中发现有不断重启的现象，请更换下电源或者 Type C 数据线再试下。

## 排查清单

| 现象 | 排查方向 |
| --- | --- |
| HDMI 无任何画面 | 确认显示器输入源选对；确认 TF 卡已烧录成功；改用[调试串口](/docs/products/orangepi-4-pro/guide/serial-console)查看启动 Log |
| 反复重启 | 多为供电不足，更换 5V/3A 电源或 Type-C 数据线 |
| 卡在启动画面 | 更换 class10 级以上 TF 卡重新烧录，见 [Windows 烧录](/docs/products/orangepi-4-pro/guide/flash-linux-windows) |
| 供电不足又不想换电源 | 可改用 [40 pin 接口 5V 引脚供电](/docs/products/orangepi-4-pro/guide/power-40pin-5v) |

:::note
**适用型号**：本文步骤针对 Orange Pi 4 Pro。其 Type-C 电源接口不支持 PD 协商，只支持固定 5V 输入，不支持 PD 适配器自动升压供电。
:::
