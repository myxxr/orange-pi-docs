---
title: 镜像烧录
description: AIpro 8T 的 TF 卡、eMMC、NVMe SSD 与 SATA SSD 烧录方法。
slug: flashing
sidebar_position: 2
---

# 镜像烧录

AIpro 8T 支持从 **TF 卡、eMMC 模块、NVMe SSD 或 SATA SSD** 启动。Linux 镜像指官网提供的 Ubuntu 或 openEuler 镜像。

## 镜像与工具

- 镜像入口：官网 Orange Pi AIpro（8T）资料下载页 → 官方镜像目录。
- Windows 工具：**Win32Diskimager**、**balenaEtcher**（若提示权限错误，右键选择“以管理员身份运行”）。
- Ubuntu 主机：balenaEtcher 或 `dd` 命令。

## 烧录到 TF 卡

### Windows（Win32Diskimager / balenaEtcher）
1. 将 TF 卡插入读卡器接入电脑，可用 SD Card Formatter 预先格式化。
2. 打开 Win32Diskimager，选择解压后的 `.img` 镜像文件与 TF 卡盘符，点击 Write。
3. 或用 balenaEtcher：Flash from file 选择镜像 → Select target 选择 TF 卡 → Flash!，等待校验完成。

:::warning
烧录会清空整张 TF 卡。选择目标盘符时务必核对容量，避免误写移动硬盘或 U 盘。
:::

### Ubuntu PC
使用 balenaEtcher 图形界面，或用 `dd` 写入（先 `lsblk` 确认 TF 卡设备节点）：

```bash title="确认镜像后写入 TF 卡(示例路径,按实际修改)"
xz -dc image.img.xz | sudo dd of=/dev/sdX bs=4M status=progress conv=fsync
```

## 烧录到 eMMC（通过 TF 卡内系统烧录）

手册中的 eMMC 烧录**不是**在电脑上直接用 USB 烧录，而是借助已启动的 TF 卡系统：

1. 将匹配的 eMMC 模块安装到板载 eMMC 插槽。
2. 先用 TF 卡启动开发板进入 Linux（例如 TF 卡里的 Ubuntu 系统）。
3. 在 TF 卡系统中识别 eMMC 设备（手册示例为 `/dev/mmcblk0`，请以 `lsblk` 实际输出为准）。
4. 将 Linux 镜像压缩包上传到该 TF 卡系统中（`.xz` 压缩包无需手动解压，balenaEtcher 会自动解压）。
5. 打开系统**已预装的 balenaEtcher**，Flash from file 选择镜像（若无权限执行 `sudo chmod 777 镜像文件名`）。
6. Select target 选择 eMMC 对应的 `/dev/mmcblk0`，点击 Flash!，提示输入密码时输入 `Mind@123`（或当前用户密码）。

## 烧录到 NVMe SSD / SATA SSD

官方手册提供独立的 NVMe SSD 与 SATA SSD 烧录章节，基本思路同样可借助 TF 卡启动后的 Linux 系统中的 balenaEtcher 写入目标 SSD，再通过拨码开关切到 SSD 启动（右、左）并断电重启。

:::note
SATA SSD 与 NVMe SSD 的拨码设置相同，主板通过 `M2_TYPE` 引脚电平自动区分插入的是 SATA 还是 NVMe 硬盘。
:::

烧录完成后别忘了把拨码开关拨到对应介质并**断电重新上电**。启动异常见[快速上手](/docs/products/orangepi-aipro-8t/guide/quick-start)与[调试串口](/docs/products/orangepi-aipro-8t/guide/serial-console)。
