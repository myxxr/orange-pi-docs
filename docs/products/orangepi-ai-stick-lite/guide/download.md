---
title: 下载镜像与资料
description: Orange Pi AI Stick Lite 官方系统镜像、用户手册、原理图、源码与烧录工具的下载入口与提取码汇总。
slug: download
sidebar_position: 2
---

# 下载镜像与资料

本文汇总 **Orange Pi AI Stick Lite** 官方提供的系统镜像、用户手册、原理图/机械图、源码与官方工具下载入口（含网盘提取码），方便不用反复翻找官网卡片。若链接后续有变动，请以官网「服务与支持 / 资料下载」页的最新内容为准。

下方同时提供 **中文站官方网盘** 与 **国际站 Google Drive** 两种下载入口，可按网络环境选择。

:::warning
**镜像必须与本型号匹配**：本页所有链接仅适用于 **Orange Pi AI Stick Lite**（外接 USB AI 推理加速卡）。即使是外观相近的同系列板子，SoC、内存和电源管理芯片也可能不同，**切勿下载并烧录其他型号的镜像**，否则可能无法启动或损坏系统。
:::

## Google Drive 下载（国际站）

以下链接整理自香橙派国际站（orangepi.org）对应型号资料页，**使用 Google Drive 分享，无需百度网盘提取码**，适合海外网络环境或不便使用国内网盘的用户。

### 资料与镜像（Google Drive）

| 资料 / 镜像名称 | Google Drive |
| --- | --- |
| 搭配使用的 OPI 镜像（Images for OPI Boards ...） | [Google Drive](https://drive.google.com/open?id=13D9HLh3DydpJF0FElWdNCNjB5NmB53EA) |
| SDK（X86 Linux）（SDK-X86 Linux） | [Google Drive](https://drive.google.com/open?id=1IFWzzoSUyU84mWK0JoQKTiQcfYKhwVTU) |
| SDK（ARM Linux）（SDK-ARM_Linux） | [Google Drive](https://drive.google.com/open?id=1Bx7VJiCQvoJd7e8TTtzH-SIujhJSozXF) |
| SDK（ARM Android）（SDK-ARM_Android） | [Google Drive](https://drive.google.com/open?id=1T2DQQEyvpV0m_N6ANrtcSDYxpjip-Zhp) |

> 部分镜像/资料包同样可能存在分卷压缩，请下载同一目录下的全部分卷后合并解压。



## 官方资料

官方资料包含用户手册、电路原理图、结构机械图、芯片数据手册、烧录工具与驱动固件等（以 Orange Pi AI Stick Lite 实际提供为准）。

| 资料 / 镜像名称 | 下载入口 | 提取码 |
| --- | --- | --- |
| 原理图 | [百度网盘](https://pan.baidu.com/s/1CTbCQpMD0oi3NqrAfyzCBQ) | 分享页内查看 |

## 产品系统与配套 SDK

以下镜像与 SDK 用于搭配香橙派开发板或电脑主机使用，并非刷入 AI Stick 本体的系统：

| 资料 / 镜像名称 | 下载入口 | 提取码 |
| --- | --- | --- |
| 与AI配合使用的OPI镜像 | [百度网盘](https://pan.baidu.com/s/1AiDnzlPxZQ3WsZuiuxXUtA) | 分享页内查看 |
| SDK-X86 Linux | [百度网盘](https://pan.baidu.com/s/1rsDMSEraUe-6_q_iZSG6wA) | 分享页内查看 |
| SDK-ARM_Linux | [百度网盘](https://pan.baidu.com/s/1sy_MS3O5A0dh3_zRQ8AfZg) | 分享页内查看 |
| SDK-ARM_Android | [百度网盘](https://pan.baidu.com/s/1pxjW4CLkGZEEdNXICjb63A) | 分享页内查看 |

## 系统怎么选

官方网盘里通常按系统类型分子目录，新手可以按用途这样选：

| 系统类别 | 适用场景 |
| --- | --- |
| 产品系统 / 配套镜像 | AI Stick Lite 用于配合开发板或主机进行推理，需搭配「与 AI 配合使用的 OPI 镜像」及对应平台 SDK |

## 下载、校验与解压注意事项

- **核对提取码**：上方表格已列出官方页面公开的提取码；如果网盘链接跳转到「输入提取码」页，手动输入对应提取码（区分小写）即可。
- **分卷压缩包合并**：如果下载下来是 `xxx.7z.001`、`xxx.7z.002` 或 `xxx.zip.001` 等多卷文件，**把所有分卷放在同一个文件夹里全部下载完整**，解压时只解压第一个分卷（或使用 7-Zip 直接右键解压第一个 `.001` 文件，软件会自动合并后续分卷）。
- **校验镜像完整性**：大镜像在网盘下载过程中容易损坏，若分享目录附带 `MD5` / `SHA256` 校验文件，烧录前先用工具核对哈希值一致。Linux/macOS 下可用 `sha256sum 文件名.img` 查看。
- **解压出 `.img` 再烧录**：下载的镜像多为压缩包，烧录工具需要的是解压后的 `.img` 镜像文件（部分烧录工具支持直接选压缩包，以工具说明为准）。
- **不要对加速棒找系统烧录工具**：AI Stick Lite 通过 USB 连接主板或电脑使用，固件/驱动通过对应 SDK 或官方资料包管理。

## 首次登录账号与下一步

- **AI Stick Lite 本身不需要烧录系统**：它是外接 AI 推理加速棒，插在香橙派主板或电脑的 USB 口上使用。上方「产品系统」中的「与AI配合使用的OPI镜像」是给**搭配的香橙派开发板**刷写的配套系统，SDK 包则按平台（X86 Linux / ARM Linux / ARM Android）安装到运行主机上。

下载完成后：[快速上手](/docs/products/orangepi-ai-stick-lite/guide/quick-start)。

## 官方网页与社区通用渠道

- **官网产品详情页**：[Orange Pi AI Stick Lite 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-AI-Stick-Lite.html)
- **官网在线资料页**：[Orange Pi AI Stick Lite 服务与支持页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-Pi-AI-Stick-Lite.html)（若后续官方更新链接，以此页面实时内容为准）
- **官方 Wiki**：[香橙派官方 Wiki](http://www.orangepi.cn/orangepiwiki/index.php/Orange_Pi_AI_Stick_Lite)
- **官方用户手册 PDF 镜像仓库**：[GitHub - OrangePi_Documentation](https://github.com/myxxr/OrangePi_Documentation)（社区汇总的部分型号官方手册 PDF，可按型号文件夹名检索；版本可能滞后于官网网盘，最新版手册请优先下载上方「官方资料」里的用户手册）
- **官方 GitHub 组织**：[github.com/orangepi-xunlong](https://github.com/orangepi-xunlong)
