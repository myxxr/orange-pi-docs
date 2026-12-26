---
title: 供电方式
description: Orange Pi Zero 3 的 Type-C 5V/2A 供电要求与 26Pin / 13Pin 5V 引脚供电说明。
slug: power
sidebar_position: 12
---

# Orange Pi Zero 3 供电方式

## 推荐方案:Type-C 5V/2A

| 项目 | 要求 |
| --- | --- |
| 接口 | USB Type-C |
| 电压 | 固定 5V |
| 电流 | 2A(5V/3A 亦可) |

:::danger
**禁止高于 5V**:不要接入高于 5V 的适配器。电压高于 5V 会烧坏开发板。
:::

- 不建议使用电脑 USB 口供电:开发板接的外设较多时容易不稳定。
- 启动不稳定时优先更换 5V/2A 或 5V/3A 电源与品质良好的 Type-C 线。

## 备选方案:26Pin / 13Pin 的 5V 引脚供电

需要 USB A 转杜邦线电源线,USB A 端接 **5V/2A 或 5V/3A** 适配器(不建议插到电脑 USB 口),红线接 26Pin 或 13Pin 的 **5V**,黑线接 **GND**,切勿接反;不稳定时换回 Type-C 供电。

详见 [GPIO 与排针](/docs/products/zero-3/guide/gpio) 中的供电说明。

## 现象与排查

| 现象 | 处理方向 |
| --- | --- |
| 上电无反应 | 确认电源为 5V、线材完好;未插 TF 卡时指示灯可能仍会亮(SPI Flash 微系统) |
| 启动中反复重启 | 多为供电不足;更换 5V/2A/3A 电源或 Type-C 线 |
| 接 13Pin 扩展板后不稳定 | 改用足功率电源,检查扩展板方向与接触 |
| 使用 26Pin/13Pin 供电时不启动 | 断电检查 5V/GND 是否接反、适配器是否达标 |

更多见[常见问题 FAQ](/docs/products/zero-3/guide/faq)。
