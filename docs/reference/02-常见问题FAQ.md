---
title: 常见问题 FAQ
description: 启动、显示、网络、外设问题的排查解答。
slug: faq
sidebar_position: 2
---

# 常见问题 FAQ

## 上电后 HDMI 没有画面

按顺序排查:

1. **供电**:确认使用 5V Type-C 电源且功率足够(Orange Pi 5 / 5 Plus 建议 5V@4A,其他常见型号 5V/3A)。供电不足会导致无法启动或反复重启。
2. **显示器与线材**:确认显示器输入源选择正确;Orange Pi Zero 3 是 Micro HDMI,需要 Micro HDMI 转接线。
3. **TF 卡**:确认镜像已正确烧录、镜像与型号匹配,TF 卡插入到位。
4. **看启动 Log**:使用 3.3V USB 转 TTL 模块连接调试串口查看卡在哪一步。

## 上电后反复重启 / 灯闪烁但起不来

绝大多数是供电问题:

- 更换足功率的 5V 电源和品质好的 Type-C 线。
- 不要使用电脑 USB 口、手机充电器或不明规格的电源。
- 不要使用会协商出高于 5V 的 PD 充电器。

## 默认账号密码是什么?

官方 Linux 镜像默认:

- 用户名 `orangepi`,密码 `orangepi`
- 用户名 `root`,密码 `orangepi`

首次登录后请立即用 `passwd` 修改。若镜像被修改过或卖家提供的是定制镜像,以镜像说明为准。

## 如何 SSH 登录开发板?

1. 确保开发板与电脑在同一局域网(插网线后 `ip a` 查看 IP)。
2. 在电脑执行 `ssh orangepi@<开发板IP>`。
3. 首次连接需确认指纹,然后输入密码 `orangepi`。

## 找不到 Wi-Fi 网络 / 没有无线图标

- **Orange Pi 5、Orange Pi 5 Plus 没有板载 Wi-Fi/蓝牙**,需要 M.2 无线模块或 USB 无线网卡。
- 其他板载无线型号可先执行 `nmcli device status` 看无线设备是否被识别,或用 `sudo nmtui` 配置。
- 极少数无线模块需要额外的驱动或固件,请查阅对应型号官方手册。

## TF 卡怎么选?多大容量?

官方手册一般要求最小 8GB、Class 10 及以上的 TF 卡,推荐 32GB 或以上品牌卡。容量过小无法放下镜像,杂牌卡容易出现写入成功但无法启动。

## 如何烧录镜像到 eMMC / NVMe?

不同平台方法不同:

- 瑞芯微(RK3566 / RK3588)平台:通常使用官方资料包里的 RKDevTool + 驱动,让开发板进入 MaskROM / Loader 模式后烧录。
- 全志平台:通常先从 TF 卡启动系统,再按官方手册使用工具写入 eMMC。
- 具体步骤请查看对应型号的用户手册,不要套用其他型号的烧录步骤。

## 电脑识别不到开发板(烧录模式)

- 确认已安装对应平台的 USB 驱动(例如瑞芯微驱动 DriverAssitant)。
- 更换质量好的数据线(部分线仅充电不能传数据),并直连电脑 USB 口。
- 确认按键操作正确:不同型号进入 MaskROM / Loader 模式的方法不同(按键组合或短接),以官方手册为准。

## 能不能用 9V / 12V 或 PD 充电器供电?

不能。开发板的 Type-C 供电输入设计为 5V,Orange Pi 5 / 5 Plus / 4 Pro 的供电口不支持 PD 协商。接入高于 5V 的电源可能直接烧毁开发板。也不要用电脑 USB 口供电。

## 40Pin GPIO 怎么用?为什么接线后没反应?

- 各型号排针数量和引脚定义不同(5 是 26Pin,Zero 3 是 26Pin + 13Pin,5 Plus / 4 Pro / 3B / 3 Plus 是 40Pin),必须按对应型号官方引脚图接线。
- 使用 GPIO 编程前安装对应型号的 wiringOP / wiringOP-Python,部分平台需要特定分支。
- 接线前断电,确认电平与供电电流,避免损坏主板。

## 系统时间和时区不对

```bash title="设置时区为上海"
sudo timedatectl set-timezone Asia/Shanghai
```

如果时间仍偏差较大,检查是否联网同步:

```bash title="启用 NTP 同步"
sudo timedatectl set-ntp true
```

## 根分区没有用满整个 TF 卡?

大多数官方镜像首次启动会自动扩容。若没有生效,可以执行:

```bash
sudo resize-helper
```

## 如何确认开发板型号?

在 Linux 系统中可查看设备树型号字符串:

```bash
cat /proc/device-tree/model
```

也可以直接查看板面丝印,或对照官方产品图片与接口布局确认。

## Orange Pi 5 / 5 Plus 有两个 Type-C,插哪个?

两个接口外观相同,但只有一个能供电:

- **Orange Pi 5 Plus**:网口旁边竖着的那个 Type-C 是电源口。
- **Orange Pi 5**:右边那个 Type-C 是电源口,中间那个没有供电功能。

另一个 Type-C 接口没有供电功能,插错会无法开机。

## 指示灯亮但进不了系统 / 没插 TF 卡灯也亮?

- Orange Pi 5 / 5 Plus / 3B:红灯上电即亮(硬件控制,只代表已通电),绿灯闪烁才表示内核已启动;红灯亮但绿灯不闪或反复重启时,优先检查电源与镜像。
- Orange Pi 3B 的 PCIe 指示灯在有数据传输时闪烁,属正常现象。
- Orange Pi Zero 3:红/绿双灯都由软件控制;出厂 SPI Flash 自带微型 Linux,所以**不插 TF 卡也可能亮灯**(U-Boot 阶段红灯亮,进入内核后绿灯闪烁)。如果 SPI Flash 被清空,未插卡时灯就不亮。

## 串口没有输出或全是乱码?

- 检查波特率:Orange Pi 5 / 5 Plus / 3B 为 **1500000**,Orange Pi Zero 3 为 **115200**。
- 使用 3.3V USB 转 TTL 模块,官方手册建议 CH340,不建议 CP2102 / PL2303(5 / 5 Plus / 3B)。
- 接线:模块 RX 接开发板 TX、模块 TX 接开发板 RX、GND 接 GND。
- 确认串口设备节点(如 `/dev/ttyUSB0`)选对。

## 如何关闭自动登录 / 设置 root 自动登录?

官方镜像默认自动登录 `orangepi`(桌面版直接进入桌面,命令行版自动登录终端)。可用以下命令调整:

```bash
sudo auto_login_cli.sh -d        # 禁止自动登录
sudo auto_login_cli.sh root      # 设置 root 自动登录
sudo auto_login_cli.sh orangepi  # 恢复 orangepi 自动登录
```

:::warning
自动登录会跳过密码验证,公共或共享设备上建议关闭,并先修改默认密码。
:::

:::note
以上为常见问题汇总,仍无法解决时请携带型号、镜像版本、报错日志到[问题反馈](/docs/community/report-issue)或[创客群](/docs/community/maker-group)提问。
:::
