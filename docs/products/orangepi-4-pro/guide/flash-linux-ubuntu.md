---
title: Ubuntu 下烧录 Linux 镜像到 TF 卡
description: 在 Ubuntu PC 上解压、校验 Debian/Ubuntu 镜像并用 balenaEtcher 烧写到 TF 卡的完整步骤，含 sha256 校验和命令。
slug: flash-linux-ubuntu
sidebar_position: 4
---

# Ubuntu 下烧录 Linux 镜像到 TF 卡

本文解决「在 Ubuntu PC 上把 Debian 或 Ubuntu 镜像写进 TF 卡」这一步。这里说的 Linux 镜像，具体指的是从 [Orange Pi 资料下载页面](/docs/products/orangepi-4-pro/guide/download)下载的 Debian 或者 Ubuntu 这样的 Linux 发行版镜像；Ubuntu PC 指的是安装了 Ubuntu 系统的个人电脑。

:::warning
烧录会**完整覆盖** TF 卡上的全部数据，且不可恢复。 balenaEtcher 中选择设备时请反复确认选中的是 TF 卡，误选电脑上的硬盘会直接抹掉系统盘数据。
:::

## 操作步骤

1. 首先准备一张 8GB 或更大容量的 TF 卡，TF 卡的传输速度必须为 class10 级或 class10 级以上，建议使用闪迪等品牌的 TF 卡。
2. 然后使用读卡器把 TF 卡插入电脑。
3. 下载 balenaEtcher 软件，下载地址为 https://www.balena.io/etcher/ 。进入下载页面后点击绿色的下载按钮，选择下载 Linux 版本的软件即可。
4. 从 Orange Pi 的资料下载页面下载想要烧录的 Linux 操作系统镜像文件压缩包，然后使用解压软件解压，解压后的文件中，以 `.img` 结尾的文件就是操作系统的镜像文件，大小一般都在 1GB 以上。以 `7z` 结尾的压缩包的解压命令如下：

```bash title="解压镜像压缩包"
7z x Orangepi4pro_1.0.0_ubuntu_jammy_desktop_xfce_linux5.15.147.7z
```

```bash title="查看解压得到的文件"
ls Orangepi4pro_1.0.0_ubuntu_jammy_desktop_xfce_linux5.15.147.*
```

输出类似下面这样，其中 `.sha` 是校验和文件，`.img` 是镜像文件：

```text
Orangepi4pro_1.0.0_ubuntu_jammy_desktop_xfce_linux5.15.147.7z
Orangepi4pro_1.0.0_ubuntu_jammy_desktop_xfce_linux5.15.147.sha   # 校验和文件
Orangepi4pro_1.0.0_ubuntu_jammy_desktop_xfce_linux5.15.147.img   # 镜像文件
```

5. 解压镜像后可以先用下面的命令计算下校验和是否正确：

```bash title="校验镜像完整性"
sha256sum -c *.sha
```

输出 `成功` 说明下载的镜像没有问题，可以放心烧录：

```text
Orangepi4pro_1.0.0_ubuntu_jammy_desktop_linux5.15.147.img: 成功
```

:::tip
如果提示校验和不匹配，说明下载的镜像有问题，请尝试重新下载，不要继续烧录。
:::

6. 然后在 Ubuntu PC 的图形界面双击 balenaEtcher 的 AppImage 即可打开（无需安装）：

```text
balenaEtcher-1.14.3-x64.AppImage
```

7. 使用 balenaEtcher 烧录 Linux 镜像的步骤如下：
   1. 首先选择要烧录的 Linux 镜像文件的路径。
   2. 然后选择 TF 卡的盘符。
   3. 最后点击 Flash 就会开始烧录 Linux 镜像到 TF 卡中。
8. 烧录过程中进度条显示为紫色，表示正在烧录 Linux 镜像到 TF 卡中。
9. Linux 镜像烧录完后，balenaEtcher 默认还会对烧录到 TF 卡中的镜像进行校验，此时进度条显示为绿色，表示镜像已经烧录完成、正在校验。
10. 成功烧录完成后如果显示绿色的指示图标，说明镜像烧录成功，此时就可以退出 balenaEtcher，然后拔出 TF 卡插入到开发板的 TF 卡槽中使用了。

## 写入 eMMC 或 SPI Flash + NVMe SSD

把 Linux 镜像烧写到板载 eMMC，或者烧写到 SPI Flash + NVMe SSD，不在本章范围，需要用到 Linux 系统下的烧写脚本。相关操作见《Orange Pi 4 Pro 用户手册》第 3.36 节「烧写 linux 镜像到 eMMC 的方法」与第 3.37 节「烧写 Linux 镜像到 SPI Flash+NVMe SSD 中的方法」。

:::note
**适用型号**：eMMC 与 NVMe SSD 相关操作依赖具体开发板是否贴装/插入对应存储模块，Orange Pi 4 Pro 的 eMMC 为可选模块、NVMe 通过 M.2 M-KEY Socket 扩展，请以手上板子的实际配置为准。
:::

烧录完成后，前往[启动开发板](/docs/products/orangepi-4-pro/guide/boot)。
