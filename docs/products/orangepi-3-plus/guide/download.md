---
title: 下载镜像与资料
description: Orange Pi 3 Plus 官方系统镜像、用户手册、原理图、源码与烧录工具的下载入口与提取码汇总。
slug: download
sidebar_position: 15
---

# 下载镜像与资料

本文汇总 **Orange Pi 3 Plus** 官方提供的系统镜像、用户手册、原理图/机械图、源码与官方工具下载入口（含网盘提取码），方便不用反复翻找官网卡片。若链接后续有变动，请以官网「服务与支持 / 资料下载」页的最新内容为准。

:::warning
**官网 3 Plus 在线资料页目前返回空白页**
经本站校对核实，香橙派官网为 Orange Pi 3 Plus 配置的静态资料页（`service-and-support/Orange-pi-3-plus.html`）文件本身为 0 字节空文件（中英文站均如此），官方总下载页列表也未单列该型号。因此本站**不收录来源不明的第三方镜像链接**，下方给出已核实可正常访问的官方入口与求助渠道。
:::

## Google Drive 下载（国际站）

:::note
香橙派国际站（orangepi.org）为 Orange Pi 3 Plus 配置的英文资料页**同样是 0 字节空白页**（与中文站情况一致），未提供 Google Drive 分享。请通过下方官方论坛与 QQ 群求助渠道索取官方镜像链接。
:::



## 已核实的官方入口

| 资源 | 链接 | 说明 |
| --- | --- | --- |
| 官网产品详情页 | [Orange Pi 3 Plus 详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-pi-3-plus.html) | 含产品简介与硬件规格参数表 |
| 官网硬件参数页 | [Orange Pi 3 Plus 参数页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/parameter/Orange-pi-3-plus.html) | 官方规格参数（已验证可访问） |
| 官方 Linux 源码与构建脚本 | [GitHub - orangepi-xunlong/orangepi-build](https://github.com/orangepi-xunlong/orangepi-build) | 官方构建系统，查看分支与 `BOARD` 支持列表确认 S905D3 支持情况 |
| 官方 GitHub 组织 | [github.com/orangepi-xunlong](https://github.com/orangepi-xunlong) | 官方内核、U-Boot 与其他开源仓库入口 |
| 官方用户手册 PDF 镜像仓库 | [OrangePi_Documentation](https://github.com/myxxr/OrangePi_Documentation) | 社区维护的部分官方手册 PDF 镜像（目前未收录 S905D3 版 3 Plus 手册） |
| 官方论坛与社区求助 | [香橙派官方论坛](http://forum.orangepi.cn/) | 可在论坛搜索 S905D3 / 3 Plus 镜像贴或发帖向官方索取最新镜像与手册链接 |

## 获取镜像与手册的建议途径

1. **论坛历史固件贴**：到[官方论坛](http://forum.orangepi.cn/)搜索关键词 `3 Plus` 或 `S905D3`，部分早期固件帖内附百度网盘或 Google Drive 链接。
2. **官方 QQ 群索取**：加入本站[创客群页面](/docs/community/maker-group)列出的官方创客 QQ 群，直接向群管理员或官方人员索取 Orange Pi 3 Plus（Amlogic S905D3）的镜像与手册分享链接。
3. **开发板购买订单渠道**：如果是从香橙派官方淘宝/天猫店购买的 3 Plus，商品详情页或店铺客服通常提供对应的网盘资料链接。

:::danger
**严禁混刷其他 3 系型号镜像**：Orange Pi 3 Plus 使用的是 **AMLogic S905D3** 芯片，与 Orange Pi 3（全志 H6）、Orange Pi 3 LTS（全志 H6）、Orange Pi 3B（RK3566）的处理器平台完全不同，**镜像绝对不能混用**。拿到镜像后请确认文件名或说明中明确标注适用 S905D3 / Orange Pi 3 Plus。
:::

## 首次登录账号与下一步

- 香橙派官方 Ubuntu / Debian Linux 镜像常见默认账号为 `orangepi`（密码 `orangepi`）、`root`（密码 `orangepi`）。部分特殊镜像或版本密码不同，若默认密码提示错误，以所用镜像发布说明为准；首次登录后请用 `passwd` 修改密码。

下载完成后：[镜像烧录教程](/docs/products/orangepi-3-plus/guide/flashing) · [快速上手](/docs/products/orangepi-3-plus/guide/quick-start) · [调试串口](/docs/products/orangepi-3-plus/guide/serial-console)。

## 官方网页与社区通用渠道

- **官网产品详情页**：[Orange Pi 3 Plus 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-pi-3-plus.html)
- **官网在线资料页**：[Orange Pi 3 Plus 服务与支持页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-pi-3-plus.html)（若后续官方更新链接，以此页面实时内容为准）
- **官方 Wiki**：[香橙派官方 Wiki](http://www.orangepi.cn/orangepiwiki/)
- **官方用户手册 PDF 镜像仓库**：[GitHub - OrangePi_Documentation](https://github.com/myxxr/OrangePi_Documentation)（社区汇总的部分型号官方手册 PDF，可按型号文件夹名检索；版本可能滞后于官网网盘，最新版手册请优先下载上方「官方资料」里的用户手册）
- **官方 GitHub 组织**：[github.com/orangepi-xunlong](https://github.com/orangepi-xunlong)
