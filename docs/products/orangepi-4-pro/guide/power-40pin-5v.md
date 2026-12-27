---
title: 使用 40 pin 接口 5V 引脚供电
description: 在 Type-C 供电不足或不方便时，改用 40 pin 扩展接口的 5V 与 GND 引脚给 Orange Pi 4 Pro 供电的接线方法与注意事项。
slug: power-40pin-5v
sidebar_position: 9
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# 使用 40 pin 接口 5V 引脚供电

本文解决「Type-C 口供电不稳定，想改从 40 pin 扩展口取电」这一步。这是备选供电方案，不是默认方案。

我们推荐的开发板的供电方式是使用 5V/3A 的 TypeC 接口的电源线插到开发板的 TypeC 电源接口来供电的。如果需要使用 40pin 接口中的 5V 引脚来给开发板供电，请确保使用的电源线能满足开发板的供电需求。如果有使用不稳定的情况，请换回 TypeC 电源供电。

## 需要准备的线材

1. 首先需要准备一根 **USB A 口转杜邦线**的电源线（一红一黑两根杜邦线）。上图所示的电源线在淘宝可以买到，请自行搜索购买。

<img src={useBaseUrl('/img/docs/orangepi-4-pro/usb-a-dupont-cable.jpg')} alt="USB A 公转杜邦线 2.54 电源线" width="360" />

## 接线方法

2. 使用 40pin 接口中的 5V 引脚来给开发板供电，电源线的接法如下：
   - 电源线的 USB A 口需要插到 **5V/3A 的电源适配器**接头上（不建议插到电脑的 USB 接口来供电，如果开发板接的外设过多，使用会不稳定）
   - **红色**的杜邦线需要插到开发板 40pin 接口的 **5V** 引脚上
   - **黑色**的杜邦线需要插到 40pin 接口的 **GND** 引脚上

:::danger
5V 引脚和 GND 引脚**切记不要接反了**，接反会直接烧毁开发板。通电前请再次确认红色线对应 5V、黑色线对应 GND。
:::

:::warning
输入端必须是 5V/3A 的电源适配器。不要使用输出电压大于 5V 的电源，也不要把 USB A 口插在电脑的 USB 口上供电——开发板外接设备较多时会因电流不足而不稳定。
:::

## 引脚位置

40pin 接口 5V 引脚和 GND 引脚在开发板中的位置如下图所示（位于 40Pin 排针靠右侧的一端）：

<img src={useBaseUrl('/img/docs/orangepi-4-pro/40pin-5v-pins.jpg')} alt="Orange Pi 4 Pro 40Pin 接口 GND 与 5V 引脚位置" width="640" />

:::note
以上图片取自《Orange Pi 4 Pro 用户手册 v1.4》第 2.11 节。不同硬件版本的引脚位置与丝印可能略有差异，接线前请以板面丝印和 [GPIO 与排针](/docs/products/orangepi-4-pro/guide/gpio) 中的 40Pin 引脚定义表（1 号引脚为 3.3V，2 号引脚为 5V，40 号引脚为 GND）为准，并用万用表确认电压后再接入。
:::

## 排查建议

| 现象 | 处理方式 |
| --- | --- |
| 接上后开发板不启动 | 断电检查红黑线是否接反、杜邦线是否插紧 |
| 运行中随机重启 | 供电不足，换回 Type-C 5V/3A 电源，见[启动开发板](/docs/products/orangepi-4-pro/guide/boot) |
| 接多个外设时不稳定 | 不要使用电脑 USB 口供电，改用 5V/3A 电源适配器 |
