---
title: FPGA 引脚定义表
description: MSOC 板载时钟、16 个 LED、拨码开关、按键、UART 与 30Pin FPC 的真实 FPGA 管脚号。
slug: pinout
sidebar_position: 4
---

# FPGA 引脚定义表

下面表格中的 **FPGA 引脚号（管脚号）** 全部摘自官方 MSOC 用户手册「1.5 Orange Pi MSOC 的引脚说明」，可直接用于 Gowin IDE 的物理约束（Pin Constraints）中绑定 Verilog 端口。

## FPGA 时钟输入

| 功能 | 原理图信号名 | FPGA 引脚 |
| --- | --- | --- |
| FPGA 时钟（25MHz 输入） | `F_CLK` | **V18** |

## 16 个 LED 灯引脚

板载两组共 16 个 LED：

| 功能 | 原理图信号名 | FPGA 引脚 |
| --- | --- | --- |
| LED 1_1 | `1_1_LED` | N13 |
| LED 1_2 | `1_2_LED` | P14 |
| LED 1_3 | `1_3_LED` | R14 |
| LED 1_4 | `1_4_LED` | N14 |
| LED 1_5 | `1_5_LED` | P15 |
| LED 1_6 | `1_6_LED` | P16 |
| LED 1_7 | `1_7_LED` | R16 |
| LED 1_8 | `1_8_LED` | P17 |
| LED 2_1 | `2_1_LED` | T18 |
| LED 2_2 | `2_2_LED` | R18 |
| LED 2_3 | `2_3_LED` | R17 |
| LED 2_4 | `2_4_LED` | W22 |
| LED 2_5 | `2_5_LED` | Y22 |
| LED 2_6 | `2_6_LED` | AA21 |
| LED 2_7 | `2_7_LED` | AB22 |
| LED 2_8 | `2_8_LED` | AB21 |

## 两组 8 位拨码开关（共 16 位）

| 拨码开关位 | 原理图信号名 | FPGA 引脚 |
| --- | --- | --- |
| A-1 / A-2 | A_1_LED_Q / A_2_LED_Q | U18 / U17 |
| A-3 / A-4 | A_3_LED_Q / A_4_LED_Q | W17 / V17 |
| A-5 / A-6 | A_5_LED_Q / A_6_LED_Q | AA19 / AA18 |
| A-7 / A-8 | A_7_LED_Q / A_8_LED_Q | AB18 / AB20 |
| B-1 / B-2 | B_1_LED_Q / B_2_LED_Q | V10 / AB12 |
| B-3 / B-4 | B_3_LED_Q / B_4_LED_Q | W10 / AA11 |
| B-5 / B-6 | B_5_LED_Q / B_6_LED_Q | AA10 / AB11 |
| B-7 / B-8 | B_7_LED_Q / B_8_LED_Q | AA9 / AB10 |


## 自定义按键 K1–K4 与 UART

| 功能 | 信号名 | FPGA 引脚 |
| --- | --- | --- |
| 自定义按键 K1 | K1 | **V20** |
| 自定义按键 K2 | K2 | **W19** |
| 自定义按键 K3 | K3 | **W20** |
| 自定义按键 K4 | K4 | **W21** |
| UART 串口 RXD | RXD | **Y19** |
| UART 串口 TXD | TXD | **U20** |

## 30Pin FPC 扩展口（20 个 GPIO）

30Pin FPC 连接器的管脚分配（摘自手册表格）：

| FPC 针号 | 信号定义 | FPGA 引脚 | FPC 针号 | 信号定义 | FPGA 引脚 |
| --- | --- | --- | --- | --- | --- |
| Pin-1 / Pin-2 | VBUS | 电源 | Pin-16 | `2_IO5` | B18 |
| Pin-3 / Pin-4 | GND | 地 | Pin-17 | `1_IO4` | A16 |
| Pin-5 | `DeBug_4` | E21 | Pin-18 | `2_IO4` | B17 |
| Pin-6 | `DeBug_2` | G21 | Pin-19 | `2_IO3` | B16 |
| Pin-7 | `DeBug_3` | D21 | Pin-20 | `1_IO3` | A15 |
| Pin-8 | `DeBug_1` | G22 | Pin-21 | `2_IO2` | B15 |
| Pin-9 | `2_IO8` | B22 | Pin-22 | `1_IO2` | A14 |
| Pin-10 | `1_IO8` | B21 | Pin-23 | `2_IO1` | B13 |
| Pin-11 | `2_IO7` | A21 | Pin-24 | `1_IO1` | A13 |
| Pin-12 | `1_IO7` | B20 | Pin-25 / Pin-26 | NC（空脚） | 不接 |
| Pin-13 | `2_IO6` | A20 | Pin-27 / Pin-28 | VCC3V3 | 3.3V 电源 |
| Pin-14 | `1_IO6` | A19 | Pin-29 / Pin-30 | GND | 地 |
| Pin-15 | `1_IO5` | A18 | | | |

30Pin FPC 的 Pin-5 至 Pin-24 正好是手册标注的 **20 个 GPIO 引脚**（对应 `1_IO1`～`2_IO8` 与 4 路 `DeBug` 信号）。

## M.2 金手指上的 PCIe 高速信号

手册引脚表中还列出了 M.2 接口上的 PCIe 差分对信号（如 `PCIE0_TXP0` B4、`PCIE0_TXM0` A4、`PCIE0_RXP1` D9 等），用于与 Kunpeng Pro 之间的 PCIe 高速数据传输测试（手册 2.10 节 PCIe 测试）。PCIe 属于高速差分信号，初学者做逻辑实验优先使用上述 GPIO 与板载外设即可。
