---
title: Orange Pi MSOC
description: Orange Pi MSOC产品介绍、核心特性与文档导航。
slug: overview
sidebar_position: 1
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Orange Pi MSOC

<img src={useBaseUrl('/img/products/orangepi-msoc.png')} alt="Orange Pi MSOC 产品外观图" width="520" />

Orange Pi MSOC 是一款专为 **Orange Pi Kunpeng Pro v1.2** 设计的国产 FPGA 开发板（扩展卡），搭载高云（Gowin）GW5AT-138PG484A FPGA 芯片。它通过 Kunpeng Pro 的 M.2 接口取电并传输 PCIe、JTAG 与 UART 信号，配合预装 Gowin IDE 的 openEuler 系统，可在 Kunpeng Pro 上完成从代码编写到板级验证的全流程 FPGA 开发。

完整参数表见[Orange Pi MSOC 硬件规格](/docs/products/orangepi-msoc/basics/hardware-specs)。

## 核心特性

- 国产 FPGA：**高云 GW5AT-138PG484A**，自主可控
- 板载 LPDDR3 **2Gbit** 内存颗粒、128Mbit SPI Flash（存放固化比特流）
- 丰富的板载教学外设：**2 个 4 位 LED 数码管、16 个 LED 灯、4 个自定义按键、2 个 8 位拨码开关**
- 30Pin FPC 扩展接口（含 **20 个 GPIO** 引脚）
- M.2 金手指集成 **USB 转 JTAG** 与 **USB 转 UART（FT2232）**，并直接由 M.2 供电（3.3V 3A）
- Kunpeng Pro 的 openEuler 系统已预装 **Gowin IDE**，无需在 x86 电脑和开发板之间来回拷贝工程

## 适用场景

- 高校 FPGA 与数字逻辑教学实验
- 国产化 FPGA（高云 GW5AT）开发入门
- PCIe 接口与 DDR 控制器验证
- 逻辑分析仪 / 串口 / 数码管等数字电路实训

## 文档导航

| 页面 | 内容 |
| --- | --- |
| [Orange Pi MSOC 硬件规格](/docs/products/orangepi-msoc/basics/hardware-specs) | Orange Pi MSOC完整硬件规格表与关键限制说明 |
| [快速上手](/docs/products/orangepi-msoc/guide/quick-start) | MSOC 与 Kunpeng Pro v1.2 的安装、版本确认与首次上电检查。 |
| [Gowin IDE 开发流程](/docs/products/orangepi-msoc/guide/gowin-ide) | 在 openEuler 上启动 Gowin IDE、License 设置与完整 FPGA 开发步骤。 |
| [比特流烧录与固化](/docs/products/orangepi-msoc/guide/bitstream) | MSOC 通过 Gowin Programmer 下载 .fs 到 SRAM 验证与固化到 SPI Flash 的方法。 |
| [FPGA 引脚定义表](/docs/products/orangepi-msoc/guide/pinout) | MSOC 板载时钟、16 个 LED、拨码开关、按键、UART 与 30Pin FPC 的真实 FPGA 管脚号。 |
| [板载外设与测试](/docs/products/orangepi-msoc/guide/peripherals) | MSOC 的 LED、按键、拨码开关、8 位数码管、UART 与 DDR 控制器测试说明。 |
| [供电、散热与注意事项](/docs/products/orangepi-msoc/guide/power-heat) | MSOC 的 M.2 取电（3.3V 3A）、散热要求与拆装安全说明。 |
| [下载镜像与资料](/docs/products/orangepi-msoc/guide/download) | 官方系统镜像、用户手册、原理图与工具下载入口（含提取码）。 |

## 官方资料

- **官网产品详情页**：[Orange Pi MSOC 官网详情页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/details/Orange-Pi-MSOC.html)
- **官方 Wiki**：[Orange Pi 官方 Wiki 主页](http://www.orangepi.cn/orangepiwiki/)（暂未收录 Orange Pi MSOC 独立 Wiki 条目）
- **镜像与资料下载**：[官方「服务与支持 / 资料下载」页](http://www.orangepi.cn/html/hardWare/computerAndMicrocontrollers/service-and-support/Orange-pi-MSOC.html)（用户手册、镜像、原理图与工具）
- 英文官网：[orangepi.org](http://www.orangepi.org/) · 中文官网：[orangepi.cn](http://www.orangepi.cn/)
- 相关文档：[Orange Pi Kunpeng Pro 文档](/docs/products/orangepi-kunpeng/basics/overview)
