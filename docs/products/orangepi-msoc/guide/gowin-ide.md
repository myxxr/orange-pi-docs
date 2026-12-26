---
title: Gowin IDE 开发流程
description: 在 openEuler 上启动 Gowin IDE、License 设置与完整 FPGA 开发步骤。
slug: gowin-ide
sidebar_position: 2
---

# Gowin IDE 开发流程

MSOC 的一大特色是开发环境直接运行在 **Kunpeng Pro 本机的 openEuler 系统**上，不需要单独一台 Windows 电脑装开发工具再拷比特流过来。

## 软件安装位置与版本要求

- Gowin IDE 在 openEuler 中的默认安装路径为 **`/opt/Gowin`**。
- 官方要求系统镜像为 **`Kunpeng-Develop-openEuler-22.03-LTS-SP4-20241022-1438.img.xz` 或更新版本**。如果手上是早期 openEuler 镜像没有预装 Gowin IDE，请到官网更新该系统的镜像。

## 启动 Gowin IDE（必须加 sudo）

手册特别强调：启动 Gowin IDE 时需要加上 `sudo` 权限，**否则在后面烧录程序的过程中会提示权限不足**。

在 Kunpeng Pro 的 openEuler 桌面打开终端，执行：

```bash title="启动 Gowin IDE(务必带 sudo)"
cd /opt/Gowin/IDE/bin
sudo ./gw_ide
```

（打开桌面「活动」找到对应图标启动也可，但命令行 `sudo ./gw_ide` 最直观可靠。）

## 设置 Gowin License

首次启动或使用综合功能时可能涉及 License 授权（手册 2.3.2 节）：

1. **申请 License**：按照手册「申请 License 的方法」小节，在高云（Gowin）官网相关页面根据机器信息申请 License 文件（通常需要填写本机网卡 MAC 地址或机器码，选择 Linux 版本对应的 License 类型）。
2. **设置 License 路径**：在 Gowin IDE 的 License 配置窗口中指定下载到的 `.lic` 授权文件所在路径，确认后授权生效。

## FPGA 工程完整开发流程

手册 2.3 节把从新建工程到板级验证的流程拆解为以下步骤：

1. **创建工程**：在 Gowin IDE 中选择对应 FPGA 器件型号（本板为 **`GW5AT-138PG484A`**），建立工程目录（新建工程时器件型号必须选对，否则引脚位置与约束会出错）。
2. **编写 FPGA 源文件**：添加 Verilog（或 VHDL）源文件，编写顶层模块逻辑。
3. **分析综合（Synthesis）**：运行综合，生成网表检查语法错误。
4. **物理约束（Pin Constraints）**：根据你的设计信号分配 FPGA 管脚（参考[引脚定义表](/docs/products/orangepi-msoc/guide/pinout)中的管脚号，如 LED 灯管脚）。
5. **布局布线（Place & Route）**：完成后生成可下载到 FPGA 的 **`.fs` 比特流文件**。
6. **板级验证**：通过 Gowin Programmer 下载比特流到 MSOC 上观察现象（详见[比特流烧录与固化](/docs/products/orangepi-msoc/guide/bitstream)）。
7. **固化到 SPI Flash（可选）**：调试通过后，将程序写入 SPI Flash，使断电重上电后自动加载该程序。

## 下载官方配套示例源码

手册「配套 FPGA 源码的下载方法」一节给出了官方示例工程压缩包 `opimsoc_fpga_sample_code.tar.gz` 的下载（在官网资料下载页的「官方工具」→ `OPi_MSOC_FPGA 配套源码` 文件夹内）。下载后上传到 Kunpeng Pro 的 openEuler 系统中解压：

```bash title="解压官方 MSOC 示例源码"
tar zxf opimsoc_fpga_sample_code.tar.gz
```

解压出的 `opimsoc_fpga_sample_code` 文件夹里包含了 LED 点灯、按键、数码管、UART、DDR 控制器和 PCIe 等现成工程，初学时建议先打开点灯工程跑通全流程，再对照里面的管脚约束改自己的代码。
