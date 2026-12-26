---
title: 下载镜像与资料
description: 给出 Orange Pi 4 Pro 中文/英文官方资料下载入口，以及镜像、源码、原理图、官方工具的存放位置说明。
slug: download
sidebar_position: 2
---

# 下载镜像与资料

本页给出官方资料下载入口。所有镜像、源码和工具都从这里获取，第三方转载的镜像无法保证与开发板匹配。

## 下载网址

| 版本 | 网址 |
| --- | --- |
| 中文版资料 | http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-4-Pro.html |
| 英文版资料 | http://www.orangepi.org/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-4-Pro.html |

## 资料包含内容

| 资料 | 存放位置 |
| --- | --- |
| Linux 源码 | 保存在 Github 上 |
| Android 镜像 | 保存在百度云盘和谷歌网盘上 |
| Ubuntu 镜像 | 保存在百度云盘和谷歌网盘上 |
| Debian 镜像 | 保存在百度云盘和谷歌网盘上 |
| 用户手册和原理图 | 芯片相关的数据手册也会放在这里 |
| 官方工具 | 主要包括开发板使用过程中需要用到的软件 |

## 镜像命名规则

官方 Linux 镜像的文件名形如 `Orangepi4pro_1.0.0_ubuntu_jammy_desktop_linux5.15.147.img`，命名规则为：

```text
开发板型号_版本号_Linux 发行版类型_发行版代号_服务器或桌面_内核版本
```

| 字段 | 说明 |
| --- | --- |
| 开发板型号 | 都是 `Orangepi4pro`。烧录镜像前，请确保镜像的这个型号名和开发板匹配 |
| 版本号 | 如 `1.x.x`，随镜像功能更新而递增；开发板 Linux 镜像的版本号最后一个数字都是偶数 |
| 发行版类型 | 目前支持 Ubuntu 和 Debian |
| 发行版代号 | `jammy` 表示 Ubuntu 22.04，`bookworm` 表示 Debian 12，`bullseye` 表示 Debian 11 |
| 服务器或桌面 | `server` 表示无桌面环境；`desktop_gnome` 表示默认安装 GNOME 桌面环境 |
| 内核版本 | 目前支持 `linux5.15` |

:::tip
同一份镜像压缩包通常附带一个 `.sha` 校验和文件。解压后先校验再烧录，可以排除下载过程中损坏的镜像，避免把「烧录后起不来」误判成开发板故障。校验方法见 [Ubuntu 下烧录 Linux 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-linux-ubuntu)。
:::

下一步按你的电脑系统选择：[Windows 下烧录 Linux 镜像](/docs/products/orangepi-4-pro/guide/flash-linux-windows)或[Ubuntu 下烧录 Linux 镜像](/docs/products/orangepi-4-pro/guide/flash-linux-ubuntu)。
