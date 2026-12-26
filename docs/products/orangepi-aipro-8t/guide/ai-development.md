---
title: AI 应用与昇腾开发
description: AIpro 8T 的昇腾 AI 环境、MindSpore 在线推理样例与内存/Swap 注意事项。
slug: ai-development
sidebar_position: 5
---

# AI 应用与昇腾开发

AIpro 8T 的算力来自昇腾 AI 处理器，开发方式与通用 CPU 或瑞芯微 NPU 不同。本页内容整理自官方用户手册的 AI 样例与系统章节。

## 系统镜像与登录用户

官方提供 Ubuntu 和 openEuler 系统镜像。桌面登录或使用昇腾工具链时，注意区分两个默认账户：
- `root`（密码 `Mind@123`）：管理员账户，安装驱动、修改系统配置时使用。
- `HwHiAiUser`（密码 `Mind@123`）：昇腾开发常用普通用户。

## 运行在线推理案例（MindSpore 样例）

官方手册第 4 章「体验 AI 应用样例」给出了通过 Jupyter Lab 运行 MindSpore 样例的方法：

1. 在系统中打开 **Jupyter Lab** 界面。
2. 双击进入 `01-quick start` 样例目录。
3. 打开 `mindspore_quick_start.ipynb` 文件。
4. 点击运行按钮（弹出确认框时点 Restart），即可看到每一轮训练的 loss 下降与预测准确率（Accuracy）提升。

## 8GB 内存版的 Swap 设置

:::warning
**8GB 内存运行大案例可能被杀进程**：官方手册明确提示，AI 样例建议在 **16GB** 内存的开发板上运行；如果是 **8GB** 版本，需要至少配置 **16GB Swap 交换空间**，否则容易出现内存不足导致系统杀死进程。
:::

如需配置 Swap，可在确认存储空间充足后参考手册「设置 Swap 内存的方法」操作。运行前也可用 `free -h` 查看当前交换空间：

```bash
free -h
df -h
```

## 内存释放与内核编译

- 手册「释放内存的方法」一节介绍了运行内存占用较高样例前的内存回收手段，运行大模型样例前建议按手册清理缓存。
- 需要定制驱动时，手册第 5 章介绍了 Linux 内核源码包的使用（交叉编译工具链安装与内核 Image 编译生效），编译前请核对当前镜像的内核版本。
