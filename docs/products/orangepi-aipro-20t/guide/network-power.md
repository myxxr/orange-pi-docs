---
title: 网络、显示与供电
description: AIpro 20T 的双 2.5G 网口、Wi-Fi 天线、双 HDMI/MIPI 显示与 PD 供电要点。
slug: network-power
sidebar_position: 6
---

# 网络、显示与供电

本页汇总 AIpro 20T 网络、视频输出和供电方面容易混淆的地方，均依据官方手册与参数表。

## 双 2.5G 以太网

板载两个 2.5G 以太网口，Linux 启动后默认通过 DHCP 自动获取 IP：

```bash
ip addr show
ip link
```

接路由器后用 `ping` 测试外网连通性。若两个网口同时接入局域网出现路由冲突，建议一次先测一个口，或用 `ip route` 规划默认路由与优先级。

## Wi-Fi 与蓝牙天线

板载 Wi-Fi 5 双频 + BT 4.2/BLE 模组，天线连接处位于板边：

- 装天线时按手册图示方向拧入 SMA/IPEX 接口，不要斜插硬拧。
- Wi-Fi 天线正确安装后再开机测试，否则信号差或射频性能不达标。

## 显示输出说明

- **HDMI0 是默认主屏**：Linux 桌面默认在 HDMI0 输出。只接 HDMI1 可能会看到黑屏或没有桌面，桌面使用请优先接 HDMI0。
- **HDMI1**：第二路 HDMI 2.0 输出（最高 4K@60）。
- **MIPI DSI**：1 路 4-Lane MIPI DSI，用于连接配套液晶屏（注意排线方向与锁扣）。

## 供电与功耗提示

- 仅使用 **Type-C PD 20V 标准 65W** 适配器，主板通过 PD 协商升压到 20V。
- 两个绿色 LED 中，靠近 RESET 的电源灯亮只代表 Type-C 已上电；靠近开关机键的绿灯点亮才说明 Linux 内核已起来。
- 使用 NVMe SSD、外接多个 USB 设备或高负载 NPU 推理时功耗上升，务必保证 65W PD 电源质量，线材尽量短且支持 5A/大电流 PD。

更多启动异常排查见[固件与 OpenHarmony](/docs/products/orangepi-aipro-20t/guide/firmware-openharmony)和[调试串口](/docs/products/orangepi-aipro-20t/guide/serial-console)。
