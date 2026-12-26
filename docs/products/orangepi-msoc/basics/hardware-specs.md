---
title: Orange Pi MSOC 硬件规格
description: Orange Pi MSOC的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi MSOC 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| FPGA 型号（手册标为 CPU） | 高云 **GW5AT-138PG484A**（Gowin） |
| 内存 | LPDDR3：**2Gbit**（手册硬件规格表；另有 DDR3 测试章节，具体颗粒位宽以原理图为准） |
| 存储 | SPI Flash：**128Mbit**（用于固化 FPGA 比特流配置） |
| 烧录接口 | **USB 转 JTAG** 接口，集成在 **M.2 金手指**中 |
| 串口接口 | **USB 转 UART** 接口（FT2232 芯片），集成在 **M.2 金手指**中 |
| 数码管 | **2 个 4 位 LED 数码管**（共 8 位数码显示） |
| LED 灯 | **16 个 LED 灯**（分两组） |
| 按键 | 4 个自定义功能按键（K1–K4）+ 1 个 **Recovery 键** |
| 拨码开关 | 2 个 **8 位拨码开关**（A 组、B 组） |
| 30Pin 扩展接口 | 30Pin FPC 扩展接口，其中 **Pin-5～Pin-24 包含 20 个 GPIO**，另含电源 VBUS、VCC3V3 与 GND |
| 电源 | **3.3V / 3A**，**由 Kunpeng Pro 的 M.2 座子直接供电** |
| 配套主板要求 | **Orange Pi Kunpeng Pro v1.2**（v1.1 的 M.2 无 USB-JTAG/UART 链路，不支持 MSOC 烧录调试） |
| 开发软件环境 | openEuler 系统中的 **Gowin IDE**（推荐 `20241022-1438` 或更新版本的预装镜像） |
| PCB 尺寸 | 43mm × 84.5mm |

:::danger
**MSOC 无法独立使用，必须由 Kunpeng Pro v1.2 带动**：手册 1.4/2.1 节明确说明，OPi MSOC 不能单独使用，需要搭配 **v1.2 版本**的 OPi Kunpeng Pro 开发板一起使用。它通过 Kunpeng Pro 的 **M.2 接口**供电、烧录比特流和传输串口数据；v1.1 版本的 Kunpeng Pro 不具备这些 M.2 内部 JTAG/UART 信号。
:::

:::note
**如何区分 Kunpeng Pro 是否为 v1.2？** 一看板上的版本丝印是否为 `v1.2`；二看下方那个 USB 接口的胶芯颜色——**白色为 v1.2**，**蓝色则不是 v1.2**（据官方 MSOC 手册 v1.0 说明）。另外仓库中还有一本《MSOC 带 MicroUSB 接口版本 用户手册》，如果你的 MSOC 板自带 MicroUSB 接口，请以对应接口版本的手册接线为准。
:::
