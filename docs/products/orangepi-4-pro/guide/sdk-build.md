---
title: 源码编译：Linux SDK 与 Android 13
description: 在 Ubuntu 22.04 x86_64 电脑上用 orangepi-build 编译 Orange Pi 4 Pro 的 U-Boot、Linux 内核、rootfs 与完整镜像，以及编译 Android 13 源码的方法。
slug: sdk-build
sidebar_position: 30
---

# 源码编译：Linux SDK 与 Android 13

想自己编译内核、U-Boot 或定制系统镜像时，Orange Pi 4 Pro（A733）对应的是 **`orangepi-build` 的 `next` 分支**（不适用于老的 RK 系列脚本习惯）和 **Android 13 的 `a733_android13` 源码**。本页整理自《Orange Pi 4 Pro 用户手册 v1.4》第 4 章与第 6 章。

:::warning
**只能在 Ubuntu 22.04 x86_64 电脑上编译**：不要在 WSL 虚拟机里编译 `orangepi-build`（官方未测试，不保证可用），也不要在开发板本机上编译。电脑需要能正常访问 GitHub（网速慢时可用 `GITEE_SERVER=yes` 从码云下载）。
:::

## 一、Linux SDK：orangepi-build

### 1. 准备 Ubuntu 22.04 环境

确认系统版本：

```bash
lsb_release -a
# Release: 22.04
# Codename: jammy
```

建议先把 Ubuntu 22.04 的 apt 源换成清华源或国内源并执行 `sudo apt-get update`，避免后续安装依赖失败。

### 2. 下载 SDK 源码与版本说明

A733 系列开发板**必须下载 `next` 分支**。GitHub 下载慢时也可以从 Gitee 下载：

```bash
sudo apt-get update && sudo apt-get install -y git

# GitHub
git clone https://github.com/orangepi-xunlong/orangepi-build.git -b next

# 或 Gitee 镜像
git clone https://gitee.com/orangepi-xunlong/orangepi-build.git -b next
```

A733 当前使用的版本：

| orangepi-build 分支 | U-Boot 版本 | Linux 内核版本 | 内核 BSP |
| --- | --- | --- | --- |
| `current` | `v2018.05` | `linux5.15` | 全志 linux5.15 BSP |

> 这里的 `current` 是**内核源码分支**，与 `orangepi-build` 仓库的 `next` 分支不是一回事，不要混淆。

U-Boot 与内核源码单独存放在独立仓库，首次编译时脚本会自动下载：

- 内核：`https://github.com/orangepi-xunlong/linux-orangepi/tree/orange-pi-5.15-sun60iw2`（Gitee 同名 `orange-pi-5.15-sun60iw2`）
- U-Boot：`https://github.com/orangepi-xunlong/u-boot-orangepi/tree/v2018.05-sun60iw2`（Gitee 同名 `v2018.05-sun60iw2`）

交叉编译工具链首次运行时会自动下载到 `toolchains/`：

- 内核 linux5.15：`gcc-arm-11.2-2022.02-x86_64-aarch64-none-linux-gnu`
- U-Boot v2018.05：`gcc-linaro-7.4.1-2019.02-x86_64_arm-linux-gnueabi`

### 3. 编译 U-Boot

```bash
cd orangepi-build
sudo ./build.sh
```

交互选择 **`U-boot package`** → 选择开发板型号 **Orange Pi 4 Pro（orangepi4pro）**，脚本开始编译。完成后输出：

- 产物目录：`output/debs/u-boot/`
- deb 包名：`linux-u-boot-current-orangepi4pro_x.x.x_arm64.deb`
- 脚本最后会打印重复编译命令，例如：

```bash
sudo ./build.sh BOARD=orangepi4pro BRANCH=current BUILD_OPT=u-boot
```

**修改 U-Boot 源码**：编译脚本默认会把本地源码与远程仓库同步，导致修改被还原。完整编译过一次后，编辑 `userpatches/config-default.conf` 将 `IGNORE_UPDATES` 设为 `"yes"` 再改代码：

```bash
vim userpatches/config-default.conf
# IGNORE_UPDATES="yes"
```

**更新到开发板测试**：把 deb 包传到开发板安装后，用 `nand-sata-install` 写入板载引导：

```bash
# PC 端
cd output/debs/u-boot
scp linux-u-boot-current-orangepi4pro_x.x.x_arm64.deb root@192.168.1.xxx:/root

# 开发板端
sudo dpkg -i linux-u-boot-current-orangepi4pro_x.x.x_arm64.deb
sudo nand-sata-install
# 选择 5 Install/Update the bootloader on SD/eMMC，回车确认后等待更新完成
sudo reboot
```

### 4. 编译 Linux 内核

```bash
sudo ./build.sh
```

选择 **`Kernel package`** → 选择是否需要弹出 `make menuconfig`（不需要改配置选第一个；需要改选第二个）→ 选择开发板型号 `orangepi4pro`，开始编译。

- 不想每次弹出内核配置界面，可临时传 `KERNEL_CONFIGURE=no`，或在 `userpatches/config-default.conf` 中永久设置 `KERNEL_CONFIGURE=no`：

```bash
sudo ./build.sh KERNEL_CONFIGURE=no
```

- 产物在 `output/debs/`：
  - `linux-image-current-sun60iw2_x.x.x_arm64.deb`（内核镜像与模块）
  - `linux-dtb-current-sun60iw2_x.x.x_arm64.deb`（设备树 dtb）
  - `linux-headers-current-sun60iw2_x.x.x_arm64.deb`（内核头文件）
- 重复编译命令示例：

```bash
sudo ./build.sh BOARD=orangepi4pro BRANCH=current BUILD_OPT=kernel KERNEL_CONFIGURE=no
```

- 改内核源码前同样需要在 `userpatches/config-default.conf` 中设置 `IGNORE_UPDATES="yes"`。
- 更新到开发板：上传 `linux-image-current-sun60iw2_*.deb` 到开发板，`sudo dpkg -i` 安装后 `sudo reboot`。

### 5. 编译 rootfs

```bash
sudo ./build.sh
```

选择 **`Rootfs and all deb packages`** → 选择型号 `orangepi4pro` → 选择 rootfs 类型（Ubuntu / Debian 发行版）→ 选择镜像类型：

- `Image with console interface (server)`：服务器版，体积小；
- `Image with desktop environment`：带桌面环境，体积大。

服务器版还可选 **Standard** 或 **Minimal**（没有特殊需求建议选 Standard，Minimal 预装软件少、部分功能可能不可用）；桌面版按脚本提示选择桌面环境类型（手册不同小节对 GNOME / XFCE 的写法不一致，请以脚本实际选项为准）。额外的软件包列表直接按回车跳过。

- 生成的 rootfs 缓存在 `external/cache/rootfs/`，例如 `jammy-xfce-arm64.<md5>.tar.lz4`；
- 文件名中 `jammy` 为发行版、`xfce`/`cli` 为桌面或服务器、`arm64` 为架构，后面的 MD5 由安装的软件包列表生成；软件包列表不变时再次编译会直接复用缓存。

### 6. 编译完整 Linux 镜像

```bash
sudo ./build.sh
```

选择 **`Full OS image for flashing`** → 选择型号 `orangepi4pro` → 选择 rootfs 类型 → 镜像类型（server / desktop）→ Standard/Minimal 或桌面环境 → 跳过额外软件包。

脚本的大致流程：初始化编译环境 → 下载/更新 U-Boot 与内核源码 → 编译 U-Boot 与内核 deb 包 → 制作 firmware/orangepi-config/板级/桌面等 deb 包 → 解压或生成 rootfs → 安装 deb 包到 rootfs → 制作镜像并格式化 ext4 分区 → 拷贝 rootfs → 更新 initramfs → 把 U-Boot bin 用 `dd` 写入镜像。

- 产物目录：`output/images/orangepi4pro_x.x.x_.../` 下的 `orangepi4pro_...img`；
- 脚本会打印重复编译命令，例如：

```bash
sudo ./build.sh BOARD=orangepi4pro BRANCH=current BUILD_OPT=image \
  RELEASE=jammy BUILD_MINIMAL=no BUILD_DESKTOP=no KERNEL_CONFIGURE=yes
```

- 编译完后在 `orangepi-build` 目录可见：`build.sh`、`external/`、`kernel/`、`u-boot/`、`output/`、`scripts/`、`toolchains/`、`userpatches/` 等。

:::tip
**加速技巧**：`sudo ./build.sh GITEE_SERVER=yes` 会从 Gitee 下载源码与依赖；第二次只改内核时用 `BUILD_OPT=kernel` 不必重新编 U-Boot 与 rootfs。
:::

## 二、Android 13 源码编译

### 1. 下载与解压源码

从百度网盘或 Google Drive 下载 Android 13 源码分卷压缩包（`a733_android13.tar.gz0*`），先校验 MD5：

```bash
md5sum -c md5sum
# a733_android13.tar.gz00: OK
# a733_android13.tar.gz01: OK
```

校验通过后合并解压：

```bash
cat a733_android13.tar.gz0* | tar -xvzf -
```

### 2. 编译环境

- 系统：Ubuntu 22.04 x86_64
- 建议硬件：内存 **16GB 或以上**，硬盘预留 **200GB 或以上**，CPU 核心数越多越好。

安装编译 Android 13 需要的软件包：

```bash
sudo apt-get update
sudo apt-get install -y git gnupg flex bison gperf build-essential \
  zip curl zlib1g-dev gcc-multilib g++-multilib libc6-dev-i386 \
  lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev ccache \
  libgl1-mesa-dev libxml2-utils xsltproc unzip u-boot-tools python-is-python3 \
  libssl-dev libncurses5 clang gawk
```

### 3. 编译 U-Boot 与内核（longan）

```bash
cd a733_android13/longan
./build.sh config
```

按提示选择：

- platform：`android`
- ic：`a733`
- board：`demo_aiot`
- flash：`default`

然后开始编译：

```bash
./build.sh
```

编译成功后会看到类似 `sun60iw2p1 compile all(Kernel+modules+boot.img) successful` 的输出。

### 4. 编译 Android 并打包镜像

```bash
cd a733_android13
source build/envsetup.sh
lunch a733_demo_aiot_arm64-userdebug
make -j8
pack
```

最终生成的 Android 镜像路径为：

```text
longan/out/a733_android13_demo_aiot_uart0.img
```

烧录方法见[烧写 Android 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-android-tf)。

## 下一步

- [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)
- [常用软件安装（Docker / Qt / ROS / 内核头文件）](/docs/products/orangepi-4-pro/guide/software)
- [镜像烧录总览](/docs/products/orangepi-4-pro/guide/flashing)
- [下载镜像与资料](/docs/products/orangepi-4-pro/guide/download)
