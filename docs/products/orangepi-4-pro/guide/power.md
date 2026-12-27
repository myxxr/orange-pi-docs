---
title: 供电方式
description: Orange Pi 4 Pro 的 Type-C 5V/3A 电源要求、开关机按键与安全关机、PoE 供电与 40Pin 5V 引脚供电说明。
slug: power
sidebar_position: 17
---

# Orange Pi 4 Pro 供电方式

## 推荐方案:Type-C 5V/3A

官方推荐使用 **Type-C 5V/3A**(5V/4A 亦可)的高品质电源适配器供电。

| 项目 | 要求 |
| --- | --- |
| 接口 | USB Type-C |
| 电压 | 固定 5V |
| 电流 | 3A(推荐);4A 亦可 |
| PD 协商 | **不支持** |

:::danger
**禁止高于 5V**:不要接入 9V、12V 等高压适配器,也不要使用会协商升压的 PD 充电器给开发板供电。电压高于 5V 会烧坏开发板。
:::

- 不要用电脑 USB 口给开发板供电;外设较多时电流不足会导致反复重启、外设掉线或无法启动。
- 启动不稳定时,优先更换 5V/3A 电源与品质良好的 Type-C 数据线。

## 备选方案:PoE 供电

Orange Pi 4 Pro 的千兆以太网口支持 PoE 供电,可通过支持 PoE 的交换机或供电器供电。具体 PoE 供电标准、功率与使用方法以官方手册为准;若使用 PoE 时出现不稳定,请换回 Type-C 供电。

## 备选方案:40Pin 5V 引脚供电

Type-C 供电不稳定或不方便时,可通过 40Pin 接口中的 5V 与 GND 引脚供电,需要 5V/3A 电源适配器并严格区分红线(5V)与黑线(GND),接反会损坏开发板。

详见[使用 40 pin 接口 5V 引脚供电](/docs/products/orangepi-4-pro/guide/power-40pin-5v)。

## 开关键与安全关机

- 开发板配有 **PWRON 开关机按键**：系统运行时**短按**开关键关机；关机后**长按**开关键开机。
- 也可以通过命令关机/重启：

```bash
sudo poweroff   # 关机，关机后再拔电源
sudo reboot     # 重启
```

:::warning
运行中直接拔掉电源断电可能导致文件系统数据丢失或损坏，建议先用 `sudo poweroff` 或短按开关键正常关机，再断开电源。
:::

板载红/绿 LED 的状态含义见[板载 LED、温度传感器与系统信息](/docs/products/orangepi-4-pro/guide/hardware-monitor)。

## 现象与排查

| 现象 | 处理方向 |
| --- | --- |
| 上电无任何反应 | 检查电源适配器是否为 5V、Type-C 线是否完好、是否接对接口 |
| 启动中反复重启 | 多为供电不足;更换 5V/3A 电源或 Type-C 线 |
| 外接多个 USB 设备后不稳定 | 改用足功率电源,或给外设单独供电 |
| 使用 40Pin 供电时无法启动 | 断电检查 5V/GND 接线是否接反、电源是否达 5V/3A |

更多见[启动开发板](/docs/products/orangepi-4-pro/guide/boot)与[常见问题 FAQ(4 Pro)](/docs/products/orangepi-4-pro/guide/faq)。
