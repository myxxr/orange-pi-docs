---
title: 烧写 Android 镜像到 eMMC
description: 借助 TF 卡量产卡方式，用 PhoenixCard 4.2.8 把 Android 固件写入 Orange Pi 4 Pro 板载 eMMC 模块的两步操作流程。
slug: flash-android-emmc
sidebar_position: 6
---

# 烧写 Android 镜像到 eMMC

本文解决「把 Android 系统装进板载 eMMC」这一步。与写 TF 卡不同，eMMC 无法直接被电脑读写，必须先用 TF 卡做成量产卡，再由开发板自己完成烧录。

:::warning
开发板的 Android 镜像只能在 Windows 平台下使用 PhoenixCard 软件烧录到 eMMC 中，PhoenixCard 软件的版本必须为 PhonixCard-4.2.8。

请不要用烧录 Linux 镜像的软件，如 Win32Diskimager 或者 balenaEtcher 来烧录安卓镜像。

另外 PhoenixCard 这款软件没有 Linux 和 Mac 平台的版本，所以在 Linux 和 Mac 平台下是无法烧录安卓镜像到 eMMC 中的。
:::

## 整体流程

此方法需要借助 TF 卡来完成，主要分为如下两步：

1. 先使用 PhoenixCard 将 Android 固件以**量产卡**的方式烧录到 TF 卡中。
2. 然后使用 TF 卡将 Android 固件烧录到 eMMC 中。

## 第一步：安装 eMMC 模块

1. 开发板预留了 eMMC 模块的扩展接口。烧录系统到 eMMC 前，首先需要购买一个与开发板 eMMC 接口相匹配的 eMMC 模块，然后将 eMMC 模块安装到开发板上。

:::warning
插装 eMMC 模块前请先断开开发板电源并拔掉 Type-C 电源线。带电插拔可能损坏 eMMC 模块或开发板。
:::

:::note
**适用型号**：eMMC 为可选模块（16GB / 32GB / 64GB / 128GB 可选），购买时需确认模块接口与 Orange Pi 4 Pro 的 eMMC 扩展接口匹配。
:::

## 第二步：制作量产卡并烧录

2. 请确保 Windows 系统已经安装了 Microsoft Visual C++ 2008 Redistrbutable - x86。如果没有安装，使用 PhoenixCard 格式化 TF 卡或者烧录 Android 镜像会提示错误。该安装包可以从 Orange Pi 4 Pro 的官方工具中下载到，也可以去微软官网下载。
3. 准备一张 8GB 或更大容量的 TF 卡，TF 卡的传输速度必须为 class10 级或 class10 级以上，建议使用闪迪等品牌的 TF 卡。
4. 使用读卡器把 TF 卡插入电脑。
5. 从 [Orange Pi 的资料下载页面](/docs/products/orangepi-4-pro/guide/download)下载 Android 镜像和 PhoenixCard 烧写工具，请确保 PhoenixCard 工具的版本为 PhonixCard-4.2.8。请不要用低于 4.2.8 版本的 PhoenixCard 软件来烧录 Android 镜像。
6. 使用解压软件解压下载的 Android 镜像的压缩包，解压后的文件中，以 `.img` 结尾的文件就是 Android 镜像文件，大小在 1GB 以上。如果不知道怎么解压，可以安装一个 360 压缩软件来解压镜像。
7. 使用解压软件解压 `PhonixCard4.2.8.zip`，此软件无需安装，在解压后的文件夹中找到 PhoenixCard 打开即可。

:::warning
PhoenixCard 的「恢复卡」（格式化）与「烧卡」都会清空 TF 卡上的全部数据。请确认软件列表中显示的盘符和容量与你准备烧录的 TF 卡一致。
:::

8. 打开 PhoenixCard 后，如果 TF 卡识别正常，会在中间的列表中显示 TF 卡的盘符和容量。请务必确认显示的盘符和你想烧录的 TF 卡的盘符是一致的；如果没有显示，可以尝试拔插下 TF 卡，或者点击 PhoenixCard 中的「刷新盘符」按钮。
9. 确认完盘符后，先格式化 TF 卡，点击 PhoenixCard 中「恢复卡」按钮即可（如果「恢复卡」按钮为灰色的无法按下，可以先点击下「刷新盘符」按钮）。

:::tip
如果格式化有问题，请尝试拔插下 TF 卡后再测试；如果重新拔插 TF 卡后还是有问题，可以重启下 Windows 电脑或者换一台电脑再试下。
:::

10. 然后开始将 Android 镜像写入 TF 卡：
    1. 首先在「固件」一栏中选择 Android 镜像的路径。
    2. 在「制作卡的种类」中选择「**量产卡**」。
    3. 然后点击「烧卡」按钮就会开始烧录。
11. 烧录完后点击「关闭」按钮即可退出 PhoenixCard。

:::warning
此处与[烧写 Android 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-android-tf)的关键差别是「制作卡的种类」必须选**量产卡**而不是「启动卡」。选错会导致 TF 卡启动后不会触发 eMMC 烧录。
:::

## 第三步：用 TF 卡烧录 eMMC

12. 将 TF 卡插入开发板，上电启动开发板后会自动将 TF 卡中的 Android 固件烧录到开发板的 eMMC 中，烧录完成后会自动关机，开发板上的 LED 灯会熄灭。

:::danger
烧录过程中**不要断电、不要拔 TF 卡**。中途断电会导致 eMMC 中的固件不完整，开发板可能无法再启动，只能重新执行整段流程。
:::

13. 此时就可以拔出 TF 卡，然后重新上电，就会启动 eMMC 中的 Android 系统了。

## 常见问题

| 现象 | 处理方式 |
| --- | --- |
| 上电后 LED 灯一直亮、长时间不熄灭 | 确认制作卡时选的是「量产卡」；换一张 class10 级以上的闪迪卡重试 |
| 重新上电仍从 TF 卡启动 | 确认已拔出 TF 卡后再上电 |
| PhoenixCard 报运行库错误 | 安装 Microsoft Visual C++ 2008 Redistrbutable - x86 |
