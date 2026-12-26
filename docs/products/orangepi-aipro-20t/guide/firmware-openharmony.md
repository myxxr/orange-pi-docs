---
title: 固件与 OpenHarmony
description: AIpro 20T 的 NPU Firmware 更新，以及 OpenHarmony 与 Linux NVMe 固件切换注意事项。
slug: firmware-openharmony
sidebar_position: 3
---

# 固件与 OpenHarmony

AIpro 20T 使用昇腾 310B 芯片，NPU Firmware 与操作系统/启动介质存在耦合。本页依据官方用户手册「开发板更新 Firmware 步骤」整理。

## 为什么需要换 Firmware？

官方手册指出：
- **默认 Firmware 不支持 OpenHarmony 启动**，要启动 OpenHarmony 必须升级对应的 NPU Firmware。
- **刷入 OpenHarmony 版 Firmware 后，会导致 Linux 使用 NVMe 启动异常**。
- 两款 Firmware 都支持从 **TF 卡启动 Linux**。

## 固件包名称与下载

到 Orange Pi AIpro（20T）资料下载页 → 官方工具 → `Ascend310B-firmware` 固件包目录下载（手册给出的文件名示例）：

| 用途 | 固件包文件名（示例） |
| --- | --- |
| 支持 OpenHarmony | `Ascend-hdk-310b-npu-firmware-soc_7.6.t7.0.b053_20T.run` |
| Linux（恢复 NVMe 启动等） | `Ascend310B-firmware-7.3.t7.0.b507-rc-signed-20t-1.6ghz-20240910.run` |

> 固件版本号会随官方更新变化，实际以资料下载页最新包名为准。

## 更新步骤

先使用 **TF 卡启动 Linux 系统**，再把 `.run` 固件包上传到 `/home` 目录：

```bash title="1. 切换到固件目录并赋予执行权限"
cd /home
chmod 777 Ascend-hdk-310b-npu-firmware-soc_7.6.t7.0.b053_20T.run
```

根据要启动的系统执行升级（二选一）：

```bash title="方案 A:更新为 OpenHarmony 支持的固件"
./Ascend-hdk-310b-npu-firmware-soc_7.6.t7.0.b053_20T.run --upgrade
```

```bash title="方案 B:恢复 Linux 固件"
./Ascend310B-firmware-7.3.t7.0.b507-rc-signed-20t-1.6ghz-20240910.run --upgrade
```

随后更新 `userBaseConfig.bin` 配置脚本：

```bash title="更新 userBaseConfig.bin"
cd /home
# 确保 update_userbaseconfig.sh 与 userBaseConfig.bin 已上传到当前目录
chmod 777 update_userbaseconfig.sh
./update_userbaseconfig.sh
```

执行完成后**重启开发板**，并通过串口或 PCIe 信息确认 PCIe 配置正常。

:::warning
更新固件属于底层操作，升级过程中不要断电或强制关机。若刷入 OpenHarmony 固件后切回 Linux NVMe 启动失败，请切回 TF 卡 Linux 重新执行方案 B 恢复 Linux 固件。
:::

## 串口判断固件不匹配

当 Firmware 不支持当前启动方式时，串口日志会出现特定错误提示。此时按官方手册流程更新对应 Firmware 即可，不必反复重刷 TF 卡。
