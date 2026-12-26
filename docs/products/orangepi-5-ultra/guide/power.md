---
title: 供电方式
description: Orange Pi 5 Ultra 的供电要求与排针 5V 引脚供电说明。
slug: power
sidebar_position: 12
---

# Orange Pi 5 Ultra 供电方式

## 推荐方案:Type-C 供电

| 项目 | 要求 |
| --- | --- |
| 接口 | USB Type-C |
| 电压 | 固定 5V |
| 电流 | 5A(手册也写 4A/5A) |
| PD 协商 | 不使用 PD 充电器,只按固定 5V 供电 |

:::danger
**禁止高于 5V**:不要接入高于 5V 的适配器。电压高于 5V 会烧坏开发板。
:::

- 不要用电脑 USB 口供电;启动不稳定时优先更换足功率 5V 电源与品质良好的 Type-C 线。

## 备选方案:排针 5V 引脚供电

40Pin 的 5V 引脚供电:使用 5V/4A 以上(建议 5V/5A)适配器与 USB A 转杜邦线电源线,红线接 5V、黑线接 GND,切勿接反。

详见 [GPIO 与排针](/docs/products/orangepi-5-ultra/guide/gpio)。

## 现象与排查

| 现象 | 处理方向 |
| --- | --- |
| 上电无反应 | 确认电源为 5V、线材完好、接口正确 |
| 启动中反复重启 | 多为供电不足;更换足功率 5V 电源或 Type-C 线 |
| 外接多个 USB 设备后不稳定 | 改用足功率电源,或给外设单独供电 |
| 使用排针供电时不启动 | 断电检查 5V/GND 是否接反、适配器是否达标 |

更多见[常见问题 FAQ](/docs/products/orangepi-5-ultra/guide/faq)。
