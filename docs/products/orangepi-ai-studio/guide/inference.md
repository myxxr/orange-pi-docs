---
title: 大模型推理与预置案例
description: AI Studio 预装模型与案例路径、CANN/MindSpore 环境与 MindIE 推理快速体验。
slug: inference
sidebar_position: 5
---

# 大模型推理与预置案例

Orange Pi 官方提供的预装 Ubuntu22.04 主机镜像里，已经预先下载了常用大模型权重和示例代码，可以直接体验大模型推理，无需先花几小时下载模型。

## 预装模型与案例存放路径

以下路径位于**主机电脑已安装并启动的官方预装 Ubuntu22.04 系统中**（手册 3.6 节）：

| 名称 | 存放路径 |
| --- | --- |
| DeepSeek-R1-Distill-Qwen-14B 模型 | `/models` |
| Janus-Pro-1B 模型 | `/models` |
| mindie_client 案例 | `/data/mindie_client` |
| chat_robot 案例 | `/data/chat_robot` |
| dify 案例 | `/data/dify` |
| janus-pro-example 案例 | `/data/janus-pro-example` |
| MindSpore NLP 案例 | `/data/mindnlp` |
| mxvision-samples 案例 | `/data/mxvision-samples` |
| Pytorch 应用案例 | `/data/notebooks_ascend310p` |
| MindSpore 应用案例 | `/data/orange-pi-mindspore` |
| samples 案例仓库 | `/data/samples` |

使用大模型前先查看根分区剩余空间是否足够（`df -h`），运行推理时注意 `/models` 目录与文件的所有者权限（手册示例中使用了 `chown root:root -R` 调整模型目录权限）。

## 预装的 AI 软件版本（手册参考版本）

手册「预装的软件说明」中列出的部分核心组件版本：

| 软件包 | 手册记录版本 |
| --- | --- |
| Ascend-cann-toolkit | 8.0.0.beta1 |
| Ascend-cann-kernels-310p | 8.0.0.beta1 |
| Ascend-mindxsdk-mxvision | 6.0.0.SPC1 |
| python3 | 3.10.12 |
| MindSpore | 2.5.0 |
| MindSpore NLP | 0.4.1 |

如果你自己重装了 Ubuntu 系统而没有用官方预装镜像，则需要自行安装对应的 CANN Toolkit 与推理引擎。

## MindIE 推理快速体验

官方手册第 3.8、3.9 节介绍了两种快速上手方式：
1. **MindIE 推理**：在终端中进入对应模型目录，按照手册给出的启动脚本调用 `mindie` 离线推理示例（例如手册演示模型目录的 `run_*.sh` 脚本）。
2. **MindIE 服务化推理**：把模型作为后端服务启动，然后通过 API 请求方式调用（便于接入 Dify 等前端应用——预置案例中已经包含了 `/data/dify` 案例）。
3. **预置案例**：手册 3.10 节还提供预置案例的一键体验入口。

此外手册第 5 章收录了大量主流开源模型的适配说明（如 Baichuan、Bloom、ChatGLM、CodeGeeX、DeepSeek、Gemma、InternLM、LLaMA、MiniCPM、Qwen 等），部署指定模型时可按对应章节操作。
