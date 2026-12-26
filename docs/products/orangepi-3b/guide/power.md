---
title: 供电方式
description: Orange Pi 3B 的 Type-C 5V/3A 供电要求与 40Pin 5V 引脚供电说明。
slug: power
sidebar_position: 12
---

# Orange Pi 3B 供电方式

## 推荐方案:Type-C 5V/3A

| 项目 | 要求 |
| --- | --- |
| 接口 | USB Type-C |
| 电压 | 固定 5V |
| 电流 | 3A |
| PD 协商 | **不支持** |

:::danger
**禁止高于 5V**:不要接入 9V/12V 适配器,也不要使用会协商升压的 PD 充电器。电压高于 5V 会烧坏开发板。
:::

- 不要用电脑 USB 口供电;供电不足会导致无法启动或反复重启。
- 启动不稳定时优先更换 5V/3A 电源与品质良好的 Type-C 线。

## 备选方案:40Pin 的 5V 引脚供电

需要 USB A 转杜邦线电源线,USB A 端接 **5V/3A** 电源适配器(不要插到电脑 USB 口),红线接 40Pin 的 **5V**,黑线接 **GND**,切勿接反;不稳定时换回 Type-C 供电。

详见 [GPIO 与排针](/docs/products/orangepi-3b/guide/gpio) 中的供电说明。

## 现象与排查

| 现象 | 处理方向 |
| --- | --- |
| 上电无反应 | 确认电源为 5V Type-C、线材完好并插紧 |
| 启动中反复重启 | 多为供电不足;更换 5V/3A 电源或 Type-C 线 |
| 外接多个 USB 设备后不稳定 | 改用足功率电源,或给外设单独供电 |
| 使用 40Pin 供电时不启动 | 断电检查 5V/GND 是否接反、适配器是否达标 |

更多见[常见问题 FAQ](/docs/products/orangepi-3b/guide/faq)。
