---
title: 大模型推理与预置案例
description: AI Studio Pro 的双芯推理、预装模型与 MindIE 推理服务部署建议。
slug: inference
sidebar_position: 5
---

# 大模型推理与预置案例

AI Studio Pro 的核心卖点是「双芯动力，算力高达 352 TOPS」以及 96GB/192GB 的大内存，适合运行单芯版难以顺畅承载的大参数模型或多模型并行推理任务。

## 硬件算力分配逻辑

两颗 Ascend 310P 在这块加速卡上是两个相对独立的计算单元（各有独立 SPI Flash，总内存 96GB/192GB 为两颗各自配置的总和）：

- **单模型跨芯 / 双芯协同**：大参数模型如果单颗芯片的内存装不下，需要推理框架支持多设备张量并行或模型切分；具体是否开箱即用取决于所用推理引擎（如 MindIE）的部署配置。
- **双模型并行（吞吐翻倍）**：最直接发挥双芯优势的方式，是把两路独立推理请求分别指定到两颗 NPU 上运行（例如 device 0 跑一路模型服务，device 1 跑另一路服务），总吞吐能力可接近线性翻倍。

## 预装模型与案例资源

使用官方预装 Ubuntu 22.04 主机镜像时，手册给出了丰富的预置模型和案例目录（位于 `/models` 与 `/data/` 下），涵盖：
- 大语言模型：DeepSeek-R1 蒸馏模型、LLaMA、Qwen、Baichuan、ChatGLM、InternLM、Gemma、MiniCPM 等系列；
- 多模态与视觉模型：Janus-Pro 等模型与案例；
- 应用框架案例：Dify、MindIE client、MindSpore NLP、mxvision-samples、PyTorch / MindSpore 示例（`/data/` 下各子目录）。

## 大模型推理与服务化部署

官方手册提供了 **MindIE 推理**与 **MindIE 服务化推理**两种快速体验方式：
- **单机离线推理**：直接调用示例脚本对单条或批量 Prompt 做推理测试，适合验证模型精度与输出效果。
- **服务化部署（Serving）**：把模型封装成常驻 HTTP/gRPC 推理服务，可配合 `/data/dify` 案例搭建前端对话应用，或让业务后端并发调用。

部署到 Pro 双芯时，记得在服务启动配置里检查当前绑定的 NPU 卡号（device id），避免两个推理实例都挤到同一颗芯片上导致另一颗闲置。
