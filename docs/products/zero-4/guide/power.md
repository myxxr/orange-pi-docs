---
title: 供电方式
description: Orange Pi Zero 4 的 Type-C 5V/3A 供电要求与双 Type-C 接口说明。
slug: power
sidebar_position: 6
---

# Orange Pi Zero 4 供电方式

## 推荐方案:Type-C 5V/3A

| 项目 | 要求 |
| --- | --- |
| 接口 | USB Type-C(标注 **Type-C 5V/3A** 的电源口) |
| 电压 | 固定 5V |
| 电流 | 3A |
| 其他 Type-C 口 | **Type-C & DP1.4** 用于 USB 3.1 与显示输出,不要当作电源口 |

:::danger
**禁止高于 5V**:不要接入高于 5V 的电源适配器,也不要通过电脑 USB 口给开发板供电。板上有两个 Type-C 接口,上电前请确认接入的是 **Type-C 5V/3A** 电源口。
:::

- 启动不稳定或反复重启时,优先更换足功率 5V/3A 电源与品质良好的 Type-C 线。
- 底板上另有 2Pin 风扇接口,可按需接入 5V 风扇散热。

## 现象与排查

| 现象 | 处理方向 |
| --- | --- |
| 上电无反应 | 确认电源为 5V/3A、线材完好、接在电源口而非 DP 口 |
| 启动中反复重启 | 多为供电不足;更换足功率 5V/3A 电源或 Type-C 线 |
| 外接多个外设后不稳定 | 改用足功率电源,或给外设单独供电 |

更多见[快速上手](/docs/products/zero-4/guide/quick-start)。
