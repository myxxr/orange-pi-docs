---
title: Windows 下烧录 Linux 镜像到 TF 卡
description: 在 Windows PC 上使用 balenaEtcher 或 Win32DiskImager 把 Debian/Ubuntu 镜像烧写到 TF 卡的完整步骤，含格式化与盘符核对要点。
slug: flash-linux-windows
sidebar_position: 3
---

# Windows 下烧录 Linux 镜像到 TF 卡

本文解决「在 Windows 上把 Debian 或 Ubuntu 镜像写进 TF 卡」这一步。这里说的 Linux 镜像，具体指的是从 [Orange Pi 资料下载页面](/docs/products/orangepi-4-pro/guide/download)下载的 Debian 或者 Ubuntu 这样的 Linux 发行版镜像。

:::warning
烧录会**完整覆盖** TF 卡上的全部数据，且不可恢复。操作前请确认选中的盘符是 TF 卡，而不是电脑上的其他硬盘或 U 盘——选错盘符会直接抹掉那块盘的数据。
:::

## 方法一：使用 balenaEtcher 烧录

### 准备镜像文件

1. 首先准备一张 8GB 或更大容量的 TF 卡，TF 卡的传输速度必须为 class10 级或 class10 级以上，建议使用闪迪等品牌的 TF 卡。
2. 然后使用读卡器把 TF 卡插入电脑。
3. 从 Orange Pi 的资料下载页面下载想要烧录的 Linux 操作系统镜像文件压缩包，然后使用解压软件解压，解压后的文件中，以 `.img` 结尾的文件就是操作系统的镜像文件，大小一般都在 1GB 以上。

### 安装 balenaEtcher

4. 下载 Linux 镜像的烧录软件 balenaEtcher，下载地址为 https://www.balena.io/etcher/ 。
5. 进入 balenaEtcher 下载页面后，点击绿色的下载按钮会跳到软件下载选择界面。
6. 然后下载 balenaEtcher Windows 版本的安装包，安装后打开即可。

:::tip
打开 balenaEtcher 时如果提示权限错误，请右键 balenaEtcher 选择「以管理员身份运行」。
:::

### 烧录镜像

7. 使用 balenaEtcher 烧录 Linux 镜像的步骤如下：
   1. 首先选择要烧录的 Linux 镜像文件的路径。
   2. 然后选择 TF 卡的盘符。
   3. 最后点击 Flash 就会开始烧录 Linux 镜像到 TF 卡中。
8. 烧录过程中进度条显示为紫色，表示正在烧录 Linux 镜像到 TF 卡中。
9. Linux 镜像烧录完后，balenaEtcher 默认还会对烧录到 TF 卡中的镜像进行校验，确保烧录过程没有出问题。此时进度条显示为绿色，表示镜像已经烧录完成、正在校验。
10. 成功烧录完成后如果显示绿色的指示图标，说明镜像烧录成功，此时就可以退出 balenaEtcher，然后拔出 TF 卡插入到开发板的 TF 卡槽中使用了。

## 方法二：使用 Win32DiskImager 烧录

### 准备 TF 卡

1. 首先准备一张 8GB 或更大容量的 TF 卡，TF 卡的传输速度必须为 class10 级或 class10 级以上，建议使用闪迪等品牌的 TF 卡。
2. 然后使用读卡器把 TF 卡插入电脑。

### 格式化 TF 卡

3. 使用 SD Card Formatter 格式化 TF 卡，其下载地址为 https://www.sdcard.org/downloads/formatter/eula_windows/SDCardFormatterv5_WinEN.zip ：
   1. 下载完后直接解压安装即可，然后打开软件。
   2. 如果电脑只插入了 TF 卡，则 "Select card" 一栏中会显示 TF 卡的盘符；如果电脑插入了多个 USB 存储设备，可以通过下拉框选择 TF 卡对应的盘符。
   3. 然后点击 "Format"，格式化前会弹出一个警告框，选择「是(Y)」后就会开始格式化。
   4. 格式化完 TF 卡后会弹出提示信息，点击确定即可。

:::warning
格式化会清除 TF 卡上的所有数据。请在这一步再次确认 "Select card" 中选中的是 TF 卡的盘符。
:::

### 烧录镜像

4. 从 Orange Pi 的资料下载页面下载想要烧录的 Linux 操作系统镜像文件压缩包，然后使用解压软件解压，解压后的文件中，以 `.img` 结尾的文件就是操作系统的镜像文件，大小一般都在 1GB 以上。
5. 使用 Win32DiskImager 烧录 Linux 镜像到 TF 卡：
   1. Win32DiskImager 的下载页面为 http://sourceforge.net/projects/win32diskimager/files/Archive/ ，下载完后直接安装即可。
   2. 首先选择镜像文件的路径。
   3. 然后确认下 TF 卡的盘符和「设备」一栏中显示的一致。
   4. 最后点击「写入」即可开始烧录。
6. 镜像写入完成后，点击「退出」按钮退出即可，然后就可以拔出 TF 卡插到开发板中启动。

## 常见问题

| 现象 | 处理方式 |
| --- | --- |
| balenaEtcher 打开时报权限错误 | 右键选择「以管理员身份运行」 |
| 烧录完成但开发板不启动 | 换一张 class10 级以上的闪迪卡重试；确认镜像型号名为 `Orangepi4pro` |
| 启动过程中不断重启 | 多为供电问题，更换 5V/3A 电源或 Type-C 数据线，见[启动开发板](/docs/products/orangepi-4-pro/guide/boot) |

烧录完成后，前往[启动开发板](/docs/products/orangepi-4-pro/guide/boot)。
