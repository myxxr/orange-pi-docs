---
title: 镜像烧录与存储
description: Orange Pi 6 的 TF 卡、双 M.2 NVMe SSD、SPI Flash 存储配置与烧录流程。
slug: storage-flashing
sidebar_position: 2
---

# 镜像烧录与存储

Orange Pi 6 提供 **TF 卡 + 双 NVMe SSD + SPI Flash** 的存储组合，没有传统板载焊死的大容量 eMMC，容量扩展灵活。

## 存储配置

| 介质 | 接口规格 | 用途建议 |
| --- | --- | --- |
| TF 卡 | 板载 TF 卡插槽 | 快速刷机体验、现场调试 |
| NVMe SSD ×2 | 2× **M.2 KEY-M（2280）**，**PCIe 4.0 x4** | 双 SSD 高速系统盘与数据盘分离 |
| SPI Flash | **64Mbit**（约 8MB） | 存放启动引导固件（U-Boot/UEFI 引导阶段） |

:::note
**M.2 KEY-M 不要插错模块**：板载 M.2 KEY-M 插槽走 PCIe 通道用于 NVMe SSD；Wi-Fi 模块应插到 **M.2 KEY-E** 座子上，两种插槽用途不同，切勿混插。
:::

## 镜像烧录到 TF 卡

在电脑上使用 balenaEtcher 烧录通用 Linux 镜像：

1. 从 Orange Pi 6 官方资料下载页获取与系统类型匹配的镜像并解压。
2. 打开 balenaEtcher → Flash from file 选择 `.img` → Select target 选择 TF 卡 → Flash!。
3. 等待写入与校验完成后，安全弹出读卡器。

Ubuntu PC 下也可使用 `dd`（先用 `lsblk` 核对 TF 卡设备节点）：

```bash title="写入 TF 卡示例"
sudo dd if=orange-pi-6.img of=/dev/sdX bs=4M status=progress conv=fsync
```

:::warning
`dd` 的 `of=` 参数一旦写错（例如写到电脑系统盘 `/dev/nvme0n1`）会导致数据全部丢失，务必核对盘符。
:::

## 从 NVMe SSD 启动与烧录 SSD

1. **最简单的方式**：在 PC 上把 NVMe SSD 装入 USB NVMe 硬盘盒，用 balenaEtcher 直接烧录系统镜像，再装入 Orange Pi 6 的 M.2 KEY-M 插槽。
2. 或在板子能从 TF 卡启动系统后，用系统内磁盘工具或 `dd` 将系统镜像写入内置 NVMe SSD（在 Linux 下一般为 `/dev/nvme0n1` / `/dev/nvme1n1`）。
3. 若需通过 BOOT 键进入特定烧录模式写入 SPI Flash 或 SSD，请按照官方用户手册对应章节与官方工具执行（BOOT 键与复位键的具体组合以手册为准）。

安装 M.2 SSD 时先取下固定螺丝，斜插金手指后压平并用螺丝固定，切勿带电插拔 SSD。
