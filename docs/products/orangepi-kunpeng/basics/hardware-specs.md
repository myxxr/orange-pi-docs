---
title: Orange Pi Kunpeng Pro 硬件规格
description: Orange Pi Kunpeng Pro的处理器、内存、存储、网络、接口、供电与尺寸完整参数表。
slug: hardware-specs
sidebar_position: 2
---

# Orange Pi Kunpeng Pro 硬件规格

以下参数整理自香橙派官方参数页。

## 硬件规格

| 项目 | 规格 |
| --- | --- |
| CPU | 4 核 64 位 Arm 处理器 + AI 处理器 |
| GPU | 集成图形处理器 |
| AI 算力 | 8 TOPS |
| 内存 | LPDDR4X 8GB / 16GB（可选），速率 3200Mbps |
| 存储 | 板载 SPI Flash 32MB；MicroSD（TF）卡槽；eMMC 插座（外接 32/64/128/256GB 模块，eMMC5.1 HS400）；M.2 M-Key 接口（2280 NVMe SSD 或 SATA SSD） |
| Wi-Fi + 蓝牙 | Wi-Fi 5 双频（2.4G / 5G）+ BT 4.2 / BLE，模组欧智通 6221BUUC |
| 以太网 | 10/100/1000Mbps，PHY 芯片 RTL8211F |
| 显示输出 | 2× HDMI 2.0 Type-A TX（4K@60fps）；1× 2-Lane MIPI DSI（FPC 连接器） |
| 摄像头 | 2× 2-Lane MIPI CSI 摄像头接口，兼容树莓派摄像头 |
| USB | USB 3.0 HOST ×2；USB Type-C 3.0 HOST ×1（手册规格表注明只支持 USB3.0，不支持 USB2.0）；Micro USB ×1（调试串口） |
| 音频 | 3.5mm 耳机孔（输入/输出）；2× HDMI 音频输出 |
| 按键 | 1× 关机键、1× RESET 复位键、2× 启动方式拨动键（BOOT1/BOOT2）、1× 升级/烧录按键 |
| 40Pin 扩展口 | GPIO、UART、I2C、SPI、I2S、PWM |
| 风扇接口 | 4Pin、0.8mm 间距，用于接 **12V 风扇**，支持 PWM 调速 |
| 电池接口 | 2Pin、2.54mm 间距，用于接 **3 串电池**，支持快充 |
| LED | 1 个电源指示灯（绿）+ 1 个软件可控指示灯（绿，GPIO4_19） |
| 电源 | Type-C PD 20V IN，标准 65W |
| 支持的操作系统 | openEuler（官方手册对应 openEuler 22.03 LTS） |
| 产品尺寸 / 重量 | 107mm × 68mm / 82g |

:::warning
**v1.1 与 v1.2 硬件差异**：只有 **v1.2** 版本的 M.2 接口包含专用于 MSOC 的 USB 转 JTAG 和 UART 信号。识别方法：看板边丝印是否为 `v1.2`，或看下方那个 USB 接口的颜色——**白色为 v1.2**，**蓝色为非 v1.2**（据官方 MSOC 手册说明）。
:::

:::warning
**供电为 20V PD-65W**：不要使用普通 5V Type-C 电源供电。Type-C HOST 口在手册规格表中注明不支持 USB2.0 设备，接老键盘鼠标若不识别请改用 USB3.0 接口。
:::
