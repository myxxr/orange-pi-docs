---
title: 比特流烧录与固化
description: MSOC 通过 Gowin Programmer 下载 .fs 到 SRAM 验证与固化到 SPI Flash 的方法。
slug: bitstream
sidebar_position: 3
---

# 比特流烧录与固化

FPGA 开发中有两种「下载」概念，效果完全不同：
- **下载到 SRAM（板级验证）**：立即生效，用于临时测试逻辑；但**开发板断电后 FPGA 内部 SRAM 配置会丢失**，下次上电恢复原样。
- **固化到 SPI Flash**：把比特流永久烧进板载 **128Mbit SPI Flash**；断电重新上电后，FPGA 会自动从 SPI Flash 读取程序运行。

本页依据官方手册「板级验证」与「把程序固化到 SPI Flash 中的方法」章节整理。

## 下载到 SRAM（临时验证）

1. 在 Gowin IDE 完成分析综合、物理约束和布局布线，生成后缀为 **`.fs`** 的比特流文件。
2. 打开 **Gowin Programmer** 下载器软件。手册提供两种打开方法：
   - 方法 A：在 Gowin IDE 菜单栏 `Tools` 中打开 `Programmer`（工具菜单里还包含 FloorPlanner 物理约束编辑器、Timing Constrains Editor 时序约束编辑器和 Programmer 下载器）。
   - 方法 B：在左侧/下方的 `Process` 窗口中双击 **`Programmer`** 运行。
3. 确认 Programmer 界面已经通过 JTAG 识别到开发板上的 GW5AT FPGA 器件（若识别不到，先在终端确认 `lsusb` 能看到 FT2232，并确认 Gowin IDE 是用 `sudo` 启动的）。
4. 确认加载的是刚生成的 `.fs` 文件（SRAM Program 模式），点击 **`Program`** 按钮，将比特流文件下载至 FPGA 的 SRAM。
5. 下载成功时 Programmer 日志窗口会打印完成提示。此时不用断电，立即在板上观察你的 LED、数码管或串口现象。

## 固化到 SPI Flash（断电保存）

当你调试满意、希望程序永久保存在板子上时：

1. 在 Gowin Programmer 界面中，双击 **`Operation` 一栏中的 `SRAM Program`**（在弹出的操作选项中选择将程序写入 SPI Flash 的编程选项，手册示例通过双击 `Operation` 列切换烧写方式）。
2. 确认选择的配置文件是你生成的 `.fs` 比特流文件，且硬件连接（USB Cable 设置）正常。
3. 点击 **`Program`** 按钮，即可将比特流文件固化至 Orange Pi MSOC 开发板的 SPI Flash 中。
4. 成功后 Programmer 会打印烧写完成日志。下次重新给 Kunpeng Pro（连带 MSOC）上电时，MSOC 会自动从 SPI Flash 加载程序运行。

:::note
MSOC 上的 **Recovery 键**（手册规格表中 1 个 recovery 键）与配置恢复相关。若固化了有问题的程序导致外设异常占用引脚，可参考手册中的按键说明恢复或重新烧写。
:::

## 下载常见报错排查

| 报错 / 现象 | 原因与解决 |
| --- | --- |
| Gowin IDE 里综合报错或器件不对 | 新建工程时芯片型号未选 `GW5AT-138PG484A`，或工程引脚约束超过封装脚位（PG484A） |
| Programmer 提示权限不足 / 打不开 USB | 你是用普通用户打开的 Gowin IDE / Programmer。退出并用 `sudo ./gw_ide`（或 sudo 启动 Programmer）重新打开 |
| Programmer 扫不到 JTAG 设备 | 检查 `lsusb` 是否有 `0403:6010` FT2232；检查 MSOC 是否插紧在 M.2 槽内；确认 Kunpeng Pro 是 v1.2 版本 |
