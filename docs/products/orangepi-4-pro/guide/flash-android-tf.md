---
title: 烧写 Android 镜像到 TF 卡
description: 使用 PhoenixCard 4.2.8 在 Windows 下把 Android 镜像以「启动卡」方式烧写到 TF 卡，含 Visual C++ 依赖安装与烧录后分区显示的说明。
slug: flash-android-tf
sidebar_position: 5
---

# 烧写 Android 镜像到 TF 卡

本文解决「把 Android 镜像写进 TF 卡并直接用 TF 卡启动 Android」这一步。Android 镜像的烧录方式与 Linux 镜像完全不同，不能混用工具。

:::warning
开发板的 Android 镜像只能在 Windows 平台下使用 PhoenixCard 软件烧录到 TF 卡中，PhoenixCard 软件的版本必须为 PhonixCard-4.2.8。

请不要用烧录 Linux 镜像的软件，如 Win32Diskimager 或者 balenaEtcher 来烧录安卓镜像。

另外 PhoenixCard 这款软件没有 Linux 和 Mac 平台的版本，所以在 Linux 和 Mac 平台下是无法烧录安卓镜像到 TF 卡中的。
:::

## 前置条件：安装 Visual C++ 运行库

1. 首先请确保 Windows 系统已经安装了 Microsoft Visual C++ 2008 Redistrbutable - x86。
2. 如果没有安装 Microsoft Visual C++ 2008 Redistrbutable - x86，使用 PhoenixCard 格式化 TF 卡或者烧录 Android 镜像会提示错误。
3. Microsoft Visual C++ 2008 Redistrbutable - x86 的安装包可以从 Orange Pi 4 Pro 的官方工具中下载到，也可以去微软官网下载。

## 烧录步骤

1. 准备一张 8GB 或更大容量的 TF 卡，TF 卡的传输速度必须为 class10 级或 class10 级以上，建议使用闪迪等品牌的 TF 卡。
2. 使用读卡器把 TF 卡插入电脑。
3. 从 [Orange Pi 的资料下载页面](/docs/products/orangepi-4-pro/guide/download)下载 Android 镜像和 PhoenixCard 烧写工具，请确保 PhoenixCard 工具的版本为 PhonixCard-4.2.8。

:::warning
请不要用低于 4.2.8 版本的 PhoenixCard 软件来烧录 Android 镜像，低于这个版本的 PhoenixCard 工具烧写的 Android 镜像可能会有问题。
:::

4. 使用解压软件解压下载的 Android 镜像的压缩包，解压后的文件中，以 `.img` 结尾的文件就是 Android 镜像文件，大小在 1GB 以上。如果不知道怎么解压 Android 镜像的压缩包，可以安装一个 360 压缩软件来解压镜像。
5. 使用解压软件解压 `PhonixCard4.2.8.zip`，此软件无需安装，在解压后的文件夹中找到 PhoenixCard 打开即可。

:::warning
PhoenixCard 的「恢复卡」（格式化）与「烧卡」都会清空 TF 卡上的全部数据。操作前请确认软件中间列表里显示的盘符和容量就是你准备烧录的那张 TF 卡。
:::

6. 打开 PhoenixCard 后，如果 TF 卡识别正常，会在中间的列表中显示 TF 卡的盘符和容量。请务必确认显示的盘符和你想烧录的 TF 卡的盘符是一致的；如果没有显示，可以尝试拔插下 TF 卡，或者点击 PhoenixCard 中的「刷新盘符」按钮。
7. 确认完盘符后，先格式化 TF 卡，点击 PhoenixCard 中「恢复卡」按钮即可（如果「恢复卡」按钮为灰色的无法按下，可以先点击下「刷新盘符」按钮）。

:::tip
如果格式化有问题，请尝试拔插下 TF 卡后再测试；如果重新拔插 TF 卡后还是有问题，可以重启下 Windows 电脑或者换一台电脑再试下。
:::

8. 然后开始将 Android 镜像写入 TF 卡：
   1. 首先在「固件」一栏中选择 Android 镜像的路径。
   2. 在「制作卡的种类」中选择「启动卡」。
   3. 然后点击「烧卡」按钮就会开始烧录。
9. 烧录完后点击「关闭」按钮即可退出 PhoenixCard，然后就可以把 TF 卡从电脑中拔出来插到开发板中启动了。

## 烧录后在 Windows 中的分区显示

烧录完 Android 系统后在 Windows 中 TF 卡只能看到一个 128MB 的分区（有些电脑可能会弹出二十几个磁盘分区，但也只能打开 128MB 的那个分区）。

:::info
这是正常现象，请不要以为 TF 卡烧坏了。之所以这样，是因为安卓系统总共有二十几个分区，但大部分分区在 Windows 系统中是无法正常识别的。此时，请放心的拔下 TF 卡然后插入开发板中启动即可。
:::

安卓系统启动后，使用 `df -h` 命令可以看到 32GB 的 TF 卡烧录完安卓系统后大概还有 24GB 的空间可以使用（二十几个分区并不会都挂载到安卓系统中，重点关注这些能看到的分区即可）。

下一步见[启动开发板](/docs/products/orangepi-4-pro/guide/boot)。如果想把 Android 写进板载 eMMC，见[烧写 Android 镜像到 eMMC](/docs/products/orangepi-4-pro/guide/flash-android-emmc)。
