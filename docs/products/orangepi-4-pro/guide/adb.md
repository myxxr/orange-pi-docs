---
title: Linux 下 ADB 调试
description: 在 Ubuntu 电脑上通过网络或 USB 数据线使用 adb 登录 Orange Pi 4 Pro 的 Linux 系统、推送文件与重启开发板的方法。
slug: adb
sidebar_position: 27
---

# Linux 下 ADB 调试

除了 SSH 和调试串口，还可以在 Ubuntu 电脑上用 **adb** 连接 Orange Pi 4 Pro 的 Linux 系统：通过网络连接，或用数据线把开发板的 USB 接口切换为 Device 模式后连接。本页整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.9 节。

:::note
Android 13 系统下的 ADB 用法（需要在开发者选项里切换 USB OTG Mode Switch）不同，见 [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)。
:::

## 网络 ADB

开发板已连上网络、知道 IP 地址后，按下面步骤操作。

1. 在开发板终端执行脚本启用网络 adb：

```bash
sudo /etc/adb_conf.sh
```

2. 确认 adbd 已经启动：

```bash
ps -ax | grep "adbd"
# 808 ? Sl 0:00 /usr/bin/adbd
```

3. 在 Ubuntu 电脑上安装 adb 工具：

```bash
sudo apt-get update
sudo apt-get install -y adb
```

4. 连接开发板（把 IP 换成开发板的实际 IP）：

```bash
adb connect 192.168.1.xxx:5555
adb devices
# List of devices attached
# 192.168.1.xxx:5555  device
```

5. 登录开发板的 Linux 系统：

```bash
adb shell
# root@orangepi4pro:/#
```

6. 常用操作：

```bash
adb push filename /root    # 上传文件到开发板的 /root
adb reboot                 # 重启开发板
```

## 使用数据线连接 ADB（Device 模式）

1. 准备一根品质良好的 **USB 2.0 公对公数据线**，连接开发板与 Ubuntu 电脑。

2. 在开发板终端运行下面的命令，把开发板 USB 接口切换为 Device 模式并启动 adbd：

```bash
sudo /etc/adb_conf.sh
ps -ax | grep "adbd"
```

3. 在 Ubuntu 电脑上确认识别到了设备：

```bash
adb devices
# e0f9f71bc343c305  device
```

4. 之后同样可以用 `adb shell` 登录、`adb push` 推送文件：

```bash
adb shell
# root@orangepi4pro:/#
adb push filename /root
```

:::tip
如果 `adb devices` 显示为空或 `unauthorized`：确认数据线是能传数据的 USB 2.0 公对公线（不是只能充电的线）；换一个电脑 USB 口重试；确认开发板上已执行 `/etc/adb_conf.sh` 且 `adbd` 进程存在。首次连接时开发板上可能出现授权弹窗，选择允许即可。
:::

## 常见问题

| 现象 | 处理方向 |
| --- | --- |
| `adb connect` 一直连不上 | 确认开发板与电脑在同一网络、IP 正确、未开防火墙拦截 5555 端口；确认 `adbd` 已启动 |
| `adb devices` 列表为空（USB 模式） | 确认使用数据线（非充电线）并已执行 `adb_conf.sh`；换 USB 口或数据线重试 |
| `adb push` 提示权限不足 | Linux 下 adb shell 已是 root，可直接推送到 `/root`；确认目标路径存在且磁盘有空间 |
| 想关闭网络 adb | 重启开发板后不会自动开启；或在开发板上停掉 `adbd` 进程 |

## 下一步

- [网络配置](/docs/products/orangepi-4-pro/guide/network)
- [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)
- [板载 LED、温度传感器与系统信息](/docs/products/orangepi-4-pro/guide/hardware-monitor)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
