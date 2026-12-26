---
title: 状态监控与风扇
description: AI Studio 的三个 LED 含义、npu-smi 温度/功率/利用率查询、风扇 PWM 与过温保护。
slug: npu-monitoring
sidebar_position: 4
---

# 状态监控与风扇

AI Studio 侧面有三个 LED 灯，安装和排查问题时，先学会看这三个灯能省掉大量猜测。

## 侧面三个 LED 的判断方法

从右到左（按手册方位：左边为 USB4 灯、中间为状态灯、右边为电源灯）：

| LED 位置 | 含义 | 亮灯规则 |
| --- | --- | --- |
| **左边** | **USB4 指示灯** | 电脑通电或开机，且 AI Studio 通过 USB4 数据线连到电脑的 USB4/雷电4 口时，左灯**常亮** |
| **中间** | **状态指示灯** | 电脑成功初始化 AI Studio 后，中间灯**闪烁**。**只有在 Ubuntu 系统里安装好 NPU 驱动包后它才会闪** |
| **右边** | **电源指示灯** | AI Studio 接通外部电源并且打开了电源开关时，右灯**常亮** |

排查逻辑：
- **右灯不亮** → 查 DC 12V 适配器、插座和自锁电源开关。
- **右灯亮、左灯不亮** → 查 USB4 数据线是否为真正的 USB4 线、电脑 USB4 口是否正常。
- **左灯常亮、中间灯一直不闪** → 可能是电脑还没装好 NPU 驱动；如果驱动已装好长时间仍不闪，手册提示「OPi AI Studio 的初始化有问题」，请检查连线并重新启动电脑与设备。

## 使用 npu-smi 查看运行状态

以下命令均需**先安装好 NPU 驱动包**。先用 `npu-smi info -l` 查出设备的 `NPU ID`：

```bash title="查询本机 NPU 的 ID 编号"
npu-smi info -l | grep NPU
```

手册示例输出中查到的 NPU ID 为 `1536`（**你的机器 ID 以实际查询结果为准**，下面命令中的 `id` 请替换成你查到的数字）：

```bash title="查看芯片温度(把 id 换成实际 NPU ID)"
npu-smi info -t temp -i id | grep Temp
# 示例输出：Temperature (C) : 42  表示当前温度 42 摄氏度
```

```bash title="查看实时功耗(瓦特)"
npu-smi info -t power -i id | grep Power
# 示例输出：NPU Real-time Power(W) : 67.6  表示当前功率 67.6 瓦
```

```bash title="查看 NPU 使用率"
npu-smi info -t usages -i id
```

此外还可以用 `npu-smi` 查询设备算力信息（手册 2.15 节「查看 NPU 算力的方法」）。

## 风扇 PWM 与过温保护

- 板载 **4Pin 12V 风扇接口**，支持 PWM 调速。手册「风扇的使用说明」提供了根据温度控制风扇转速的命令（同样需要先装好驱动包）。
- 手册专门设有「**过温下电说明**」一节：当芯片温度超过安全阈值时，设备具备过温保护机制。如果你发现设备高负载下掉线或停止响应，请先检查风扇是否运转正常、散热口是否被堵。
