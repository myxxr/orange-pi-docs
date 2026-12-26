---
title: 供电方式
description: Orange Pi 3 Plus 的 Type-C 5V/3A 供电要求与 40Pin 5V 供电注意事项。
slug: power
sidebar_position: 12
---

# Orange Pi 3 Plus 供电方式

## 推荐方案:Type-C 5V/3A

| 项目 | 要求 |
| --- | --- |
| 接口 | USB Type-C |
| 电压 | 固定 5V |
| 电流 | 3A |

:::danger
**禁止高于 5V**:不要接入高于 5V 的适配器。官方参数页未标注支持 PD 协商,请按固定 5V 使用,避免使用可能协商升压的 PD 充电器。
:::

- 不要用电脑 USB 口供电;供电不足会导致无法启动、反复重启或不稳定。
- 启动不稳定时优先更换 5V/3A 电源与品质良好的 Type-C 线。

## 备选方案:40Pin 的 5V 引脚供电

Orange Pi 3 Plus 提供 40Pin 扩展口。如需通过 40Pin 的 5V 引脚供电:

- 使用能提供 5V/3A 的电源适配器与 USB A 转杜邦线电源线,不建议使用电脑 USB 口。
- 红线接 40Pin 的 **5V**,黑线接 **GND**,切勿接反。
- 不稳定时换回 Type-C 供电。

:::warning
**引脚位置以官方手册为准**:Orange Pi 3 Plus 官方手册未收录在当前资料库,插线前请对照官网用户手册中的 40Pin 引脚图确认 5V 与 GND 位置。
:::

## 现象与排查

| 现象 | 处理方向 |
| --- | --- |
| 上电无反应 | 确认电源为 5V、线材完好、开关已打开 |
| 启动中反复重启 | 多为供电不足;更换 5V/3A 电源或 Type-C 线 |
| 外接多个 USB 设备后不稳定 | 改用足功率电源,或给外设单独供电 |

更多见[常见问题 FAQ](/docs/products/orangepi-3-plus/guide/faq)。
