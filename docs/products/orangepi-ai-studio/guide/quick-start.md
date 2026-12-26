---
title: 快速上手
description: AI Studio 首次连接电脑（USB4 线 + 120W 电源）与开机初始化顺序。
slug: quick-start
sidebar_position: 1
---

# 快速上手

Orange Pi AI Studio 是一台外接式昇腾推理解析卡，类似外置显卡坞：它需要**外接电源供电**并通过 **USB4 数据线**连到电脑，由电脑给它分配算力任务。

## 准备配件（缺一不可）

| 配件 | 关键要求 |
| --- | --- |
| USB4 数据线 | 标称 **USB4、40Gbps** 规格的数据线（兼容雷电 4 线材）；**普通 Type-C USB3.x 数据线不能用** |
| 电源适配器 | **DC 5.5×2.5mm 圆口，12V 10A（120W）** 电源适配器（官方手册指定规格） |
| 主机电脑 | 带有 **USB4 或雷电 4** 接口的 **x86_64** 电脑（不支持普通 Type-C USB3.x 口；不推荐使用雷电 3 口） |
| 散热与摆放 | 放在通风良好的桌面，不要遮挡进出风口；保留散热风扇正常运行 |

## 为什么普通 Type-C 线不能用？

USB4 与雷电 4 不仅传数据，还支持 **PCIe 隧道（PCIe Tunneling）**。AI Studio 在电脑眼里是一个 PCIe 设备，普通 USB3.x Type-C 线没有承载 PCIe 隧道信号，插上去最多只能充电或根本无反应。

## 连接与开机顺序

1. 先把电源适配器的 DC 圆头插入 AI Studio 的 **DC 5.5×2.5mm** 电源口，适配器另一端接通市电（此时若电源开关打开，右侧电源指示灯亮起）。
2. 用 **USB4 数据线**连接 AI Studio 的 USB4 口与电脑的 USB4 / 雷电 4 接口。
3. 按下机身上的**自锁开关机键**，使设备进入开机状态（自锁键按下保持接通，再按弹起断开）。
4. 在电脑上确认 USB4 链路识别：
   - **左侧 LED（USB4 指示灯）**：当电脑已通电开机且通过 USB4 线连接到电脑 USB4/雷电4 口时，左灯**常亮**，代表 USB4 物理链路已连通。
5. 若尚未在电脑操作系统中安装 NPU 驱动，中间的 LED 暂时**不会闪烁**——需要先按[驱动与固件安装](/docs/products/orangepi-ai-studio/guide/driver-setup)安装 310P NPU 驱动包和固件。

## 验证设备是否初始化成功

装好驱动后，**中间的状态 LED 开始闪烁**即说明电脑成功初始化了 AI Studio。此时在电脑的终端执行（Linux 与 Windows 均可）：

```bash
npu-smi info
```

如果能正常打印出 AI Studio 的设备信息与算力信息，就说明硬件、链路与驱动已完全就绪。

## 下一步

- 主机电脑配置与内核要求见[主机与系统要求](/docs/products/orangepi-ai-studio/guide/host-system)。
- 三个 LED 的详细判断逻辑见[状态监控与风扇](/docs/products/orangepi-ai-studio/guide/npu-monitoring)。
