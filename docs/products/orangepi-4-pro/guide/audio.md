---
title: 音频输出与录音
description: Orange Pi 4 Pro 的耳机、喇叭、HDMI 音频播放与板载麦克风录音方法，含声卡设备号（hw:0,0 / hw:1,0）与排查表。
slug: audio
sidebar_position: 24
---

# 音频输出与录音

Orange Pi 4 Pro 板载音频由 **ES8323 音频编解码芯片**负责，提供 3.5mm 耳机插孔（支持音频输入/输出）、单扬声器接口和板载麦克风；HDMI 也支持音频输出。本页命令整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.13 节。

## 声卡设备说明

先用下面的命令查看系统识别到的声卡：

```bash
aplay -l
```

正常情况下会看到两个播放设备：

| 声卡 | 设备名 | 对应接口 | 播放设备号 |
| --- | --- | --- | --- |
| card 0 | `allwinnerhdmi` | HDMI 音频输出 | `hw:0,0` |
| card 1 | `sndi2s4`（ES8323） | 3.5mm 耳机 / 板载喇叭 / 板载 MIC 录音 | `hw:1,0` |

:::note
声卡编号可能因镜像版本或插入的设备不同而变化，请以 `aplay -l` 实际输出为准。下文命令按上表的 `hw:0,0` / `hw:1,0` 编写。
:::

## 播放音频

系统里自带测试音频 `/usr/share/sounds/alsa/audio.wav`，可以直接用来验证各接口。

### 耳机输出

把耳机插入 3.5mm 耳机孔后执行：

```bash
sudo aplay -D hw:1,0 /usr/share/sounds/alsa/audio.wav
```

### 喇叭输出

开发板上的喇叭座规格为 **2pin、1mm 间距**，接好对应喇叭后执行（与耳机共用 ES8323 声卡）：

```bash
sudo aplay -D hw:1,0 /usr/share/sounds/alsa/audio.wav
```

### HDMI 音频

用 HDMI 线连接到支持音频输出的显示器或电视，无需其他设置：

```bash
sudo aplay -D hw:0,0 /usr/share/sounds/alsa/audio.wav
```

### 桌面系统下切换输出设备

桌面版镜像可以直接用文件管理器找到 `audio.wav`，右键选择用 VLC 打开播放。要切换 HDMI / 耳机 / 喇叭输出，先打开系统的**音量控制**界面，在播放音频时于 **Playback**（输出设备）选项卡中选择目标设备即可。

## 录音

### 板载麦克风

开发板上有板载 MIC，下面的命令会通过板载 MIC 录一段音频并实时播放到 HDMI：

```bash
arecord -Dhw:1,0 -f cd | aplay -Dhw:0,0 -f cd
```

### 带麦克风的耳机

把带 MIC 的耳机插入耳机孔后，需要先通过 I2C 切换 ES8323 的输入通道，再进行录音。若系统没有 `i2cset`，先安装 `i2c-tools`：

```bash
sudo apt install -y i2c-tools
sudo i2cset -y -f 7 0x10 0x23 0x10
arecord -Dhw:1,0 -f cd | aplay -Dhw:0,0 -f cd
```

> 命令中的 `7` 是 ES8323 所在的 I2C 总线号，`0x10` 为芯片地址（I2C 设备名 `ES8323.7-0010` 即对应总线 7、地址 0x10）。

## Android 系统说明

根据官方手册的 Android 13 功能适配表：HDMI 音频正常，但**耳机音频、板载 MIC、喇叭在 Android 13 下暂不支持**。需要在 Android 下使用音频时请改用 HDMI 音频输出，或切换到 Linux 系统。

## 排查

| 现象 | 处理方向 |
| --- | --- |
| `aplay -l` 看不到 sndi2s4 声卡 | 确认使用官方 Linux 镜像；检查 `/proc/asound/cards`；必要时重启系统 |
| 耳机/喇叭没声音 | 确认 `-D hw:1,0` 没写错；检查喇叭线序与音量；桌面系统在音量控制中选对 Playback 设备 |
| HDMI 没声音 | 确认显示器/电视支持音频输出且输入源正确；确认使用 `-D hw:0,0` |
| 录音没有声音 | 确认使用 `-Dhw:1,0`；带 MIC 的耳机需先执行上面的 `i2cset` 命令；检查 MIC 是否被静音（`alsamixer`） |

## 下一步

- [显示与视频输出](/docs/products/orangepi-4-pro/guide/display)
- [MIPI 摄像头（OV13850 / IMX219）](/docs/products/orangepi-4-pro/guide/camera)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
