---
title: 快速上手
description: RV2 的配件、上电启动顺序、默认登录账号与指示灯状态。
slug: quick-start
sidebar_position: 1
---

# 快速上手

RV2 上电即可自动启动（无需像 RV 那样长按开机键），支持 Ubuntu 24.04 与 OpenHarmony 5.0。本页依据官方手册整理。

## 准备配件

| 配件 | 要求 |
| --- | --- |
| TF 卡 | 8GB 及以上，Class 10；OpenHarmony TF 卡官方建议 16GB 及以上、Class 10+ |
| 电源 | Type-C **5V/5A**（5V/4A 亦可），**不支持 PD 协商** |
| 显示器（可选） | HDMI 2.0 线 + 显示器，或配套 4-Lane MIPI DSI 屏 |
| USB 键鼠（可选） | USB 接口键鼠 |
| 网线（可选） | 两个千兆网口任选一个 |
| 串口模块（可选） | 3.3V USB 转 TTL 模块接 3Pin 调试串口 |

## 首次启动步骤

1. 插入烧好 RV2 专用镜像的 TF 卡（若使用已烧录好的 NVMe SSD 或 eMMC 模块，可不插 TF 卡；注意**有系统的 TF 卡优先级高于 eMMC**）。
2. 连接 HDMI 显示器或 LCD 屏，接上 USB 鼠标和键盘。
3. 插入网线（网口接路由器）。
4. 连接 **5V/5A（或 5V/4A）** Type-C 电源并打开电源开关。

:::warning
不要用高于 5V 的电源适配器，也不要接到电脑 USB 口给开发板供电。启动反复重启通常由电源功率不足或线材过细引起。
:::

5. 正常上电后：红色 LED 常亮表示电源接通，绿色 LED 在内核启动后持续闪烁。

## 默认登录账号

Ubuntu 24.04 镜像默认账号：

| 用户名 | 密码 |
| --- | --- |
| `orangepi` | `orangepi` |
| `root` | `orangepi` |

- Linux 系统默认自动登录终端，默认用户名为 `orangepi`。
- 输入密码时终端不显示字符，输完直接回车。

## 指示灯与自定义控制

板载两个 LED（一红一绿）：
- **红灯**：电源接通即常亮，由硬件控制，软件无法关闭。
- **绿灯**：内核启动后一直闪烁，由软件控制（sysfs 节点 `/sys/class/leds/sys-led`）。

```bash title="修改绿灯行为(root 用户执行)"
echo none > /sys/class/leds/sys-led/trigger          # 停止闪烁
echo default-on > /sys/class/leds/sys-led/trigger    # 常亮
echo heartbeat > /sys/class/leds/sys-led/trigger     # 恢复闪烁
```
