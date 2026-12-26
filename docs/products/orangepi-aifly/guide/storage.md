---
title: 存储与启动介质
description: AIFLY 的 TF、eMMC（与 SPI 二选一）与 M.2 NVMe 存储配置及使用建议。
slug: storage
sidebar_position: 3
---

# 存储与启动介质

AIFLY 支持 **TF 卡、M.2 NVMe SSD、eMMC** 三种存储路径，官方称之为「三重存储扩展」，方便把系统盘与录像数据盘分开。

## 存储接口规格

| 介质 | 规格 | 说明 |
| --- | --- | --- |
| TF 卡 | SDIO 接口 | 常用系统启动与调试介质 |
| eMMC 插槽 | 32 / 64 / 128 / 256GB 可选，eMMC 5.1 | 可插拔 eMMC 模块（非全部板载焊死） |
| SPI Flash | 128Mbit | 与 eMMC 接口**二选一**配置 |
| M.2 NVMe SSD | M.2 2280，**PCIe Gen2.0 x1** | 高速大容量固态硬盘（注意速率通道为 PCIe 2.0 x1，非 x4） |

## 系统盘与数据盘分离建议

对于机载视觉与巡检场景，录像文件持续写入会加速存储磨损，官方建议采用：
- **系统盘**：eMMC 或 TF 卡启动系统，保持稳定只读或轻量写入；
- **数据盘**：M.2 2280 NVMe SSD 专门存放巡检录像与采集数据，方便任务结束后拔盘取回数据。

## 查看与挂载存储

进入 Ubuntu 22 系统后查看块设备：

```bash title="查看已识别的存储设备与容量"
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT
```

:::danger
使用 `mkfs` 格式化或 `dd` 写入任何块设备前，请务必通过容量大小确认目标设备身份，避免误格式化正在运行的系统盘导致无法启动。
:::

安装 M.2 2280 SSD 前先断电，注意插槽是 **M-Key NVMe** 接口（PCIe 协议），不支持仅走 SATA 协议的 M.2 SSD。
