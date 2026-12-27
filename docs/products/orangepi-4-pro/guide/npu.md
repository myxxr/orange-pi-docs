---
title: NPU 使用（模型转换与板端部署）
description: 在全志 ACUITY 环境中转换、量化模型为 NBG，并在 Orange Pi 4 Pro 上用官方 ai-sdk 部署 yolov5、resnet50 等示例的完整流程。
slug: npu
sidebar_position: 28
---

# NPU 使用（模型转换与板端部署）

Orange Pi 4 Pro 的全志 A733 集成 **3 TOPS NPU**，官方 Linux 驱动适配情况为 OK。全志的 NPU 工具链分成两段：**PC 端**用 ACUITY（Docker 镜像）把 ONNX 等模型转换、量化为 NPU 可用的 NBG 文件；**板端**用官方 `ai-sdk` 里的 C++ 示例加载 `.nb` 模型并推理。

本页流程整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.35 节，以 yolov5s 为例，其他模型只需替换对应的示例与模型文件。

:::note
**软件从哪里获取**：ACUITY Docker 压缩包（`docker_images_v2.0.x.zip`）来自全志网盘；`ai-sdk.tar.gz` 在 Orange Pi 官网 Orange Pi 4 Pro「官方工具」网盘中，下载入口见[下载镜像与资料](/docs/products/orangepi-4-pro/guide/download)。手册示例中的 VIPLite 驱动版本为 `2.0.3.2-AW-2024-08-30`。
:::

## 一、PC 端：模型转换与量化

PC 端建议使用安装了 Ubuntu 22.04 的 x86_64 电脑（或虚拟机），需要 Docker 环境。

### 1. 准备 Docker 与 ACUITY 镜像

```bash
sudo apt update
sudo apt install -y docker.io
docker -v
```

把下载的 ACUITY Docker 压缩包解压并导入镜像：

```bash
unzip docker_images_v2.0.x.zip
cd docker_images_v2.0.x
unzip ubuntu-npu_v2.0.10.tar.zip
sudo docker load -i ubuntu-npu_v2.0.10.tar
```

### 2. 准备 ai-sdk 并启动容器

把 Orange Pi 官方工具中的 `ai-sdk.tar.gz` 解压到 `docker_data` 目录，然后把该目录挂载进容器：

```bash
mkdir docker_data
tar -xvf ai-sdk.tar.gz -C docker_data
cd docker_data
sudo docker run --ipc=host -itd -v ${PWD}:/workspace --name allwinner_v2.0.10 \
  ubuntu-npu:v2.0.10 /bin/bash
sudo docker exec -it allwinner_v2.0.10 /bin/bash
```

之后的模型转换命令都在容器内的 `/workspace/ai-sdk` 中执行。

### 3. 转换与量化 yolov5s 模型

进入模型目录并初始化环境：

```bash
cd /workspace/ai-sdk/models
source env.sh v3
cp ../scripts/* .
```

`yolov5s-sim` 目录中已提供固定输入尺寸为 `(1,3,640,640)` 的 `yolov5s-sim.onnx`，以及量化所需的 `dataset.txt`、`channel_mean_value.txt` 和示例图片。依次执行：

```bash
# 1) 导入模型
./pegasus_import.sh yolov5s-sim

# 2) 修改 inputmeta 中的 scale 为 0.00392157
vim yolov5s-sim/yolov5s-sim_inputmeta.yml

# 3) 量化（默认 uint8）
./pegasus_quantize.sh yolov5s-sim uint8

# 4) 仿真验证
./pegasus_inference.sh yolov5s-sim uint8

# 5) 导出 NPU 可用的 NBG 模型
./pegasus_export_ovx.sh yolov5s-sim uint8
```

导出的 NBG 文件位于：

```text
yolov5s-sim/wksp/yolov5s-sim_uint8_nbg_unify/network_binary.nb
```

> `ai-sdk/models` 下还提供了其他模型的转换示例，转换思路相同，具体脚本参数以目录里的示例为准。

## 二、板端：部署与运行示例

### 1. 板端环境准备

```bash
sudo apt update
sudo apt install -y libopencv-dev cmake
```

把 `ai-sdk.tar.gz` 上传到开发板（可用 `scp` 或 `adb push`）并解压：

```bash
tar -xvf ai-sdk.tar.gz
cd ai-sdk
ls
# examples machinfo Makefile models scripts tests tools unified-android unified-tina viplite-android viplite-tina
```

### 2. 编译并运行示例

官方 `ai-sdk/examples/` 下的示例均为 CMake 工程，通用编译方式：

```bash
cd ~/ai-sdk/examples/<示例名>
mkdir -p build && cd build
cmake ..
make
```

各示例的运行命令（在各自的 `build` 目录下执行）：

| 示例 | 用途 | 运行命令 | 输出 |
| --- | --- | --- | --- |
| `yolov5` | 目标检测 | `./yolov5 ../model/v3/yolov5.nb ../input_data/dog.jpg ./yolov5 nbg input` | 终端打印检测框与类别，当前目录生成 `result.png` |
| `resnet50` | 图像分类 | `./resnet50 ../model/v3/resnet50.nb ../input_data/dog_224_224.jpg` | 终端打印 top5 类别与概率 |
| `struct2depth` | 深度估计 | `./struct2depth -b ../model/v3/struct2depth.nb -i ../input_data/0015.jpg` | 当前目录生成 `disp_*.jpg` 与 `output_*.txt` |
| `transformer_cls` | Transformer 图像分类 | `./transformer_cls ../model/v3/transformer_cls.nb ../input_data/cat_224_224.jpg` | 终端打印 top5 分类结果 |
| `yolact` | 实例分割 | `./yolact ../model/v3/yolact.nb ../input_data/dog_550_550.jpg` | 当前目录生成 `result.png` |
| `deepspeech2` | 语音识别 | `./deepspeech2 ../model/v3/deepspeech2.nb ../input_data/1188-133604-0010.flac_756_161_1.tensor` | 终端打印识别文本 |
| `chineseocr` | 中文 OCR | `./chineseocr -d ../model/v3/ -1 dbnet_1024 -2 angle_net -3 crnn_lite_lstm_256 -4 keys.txt -i ../input_data/1.jpg` | 终端打印识别到的文字 |

以 yolov5 为例，运行成功时会先打印 VIPLite 驱动版本，再输出类似下面的结果（并生成 `result.png`）：

```text
detection num: 3
16: 87%, [ 134, 216, 308, 552], dog
2: 54%, [ 463, 77, 693, 170], car
1: 49%, [ 160, 131, 562, 423], bicycle
```

:::tip
如果运行报找不到模型或输入文件，请核对 `../model/v3/` 与 `../input_data/` 下的文件名是否与当前 `ai-sdk` 版本一致。NPU 示例使用板载 NPU 推理，不依赖 [Debian Bullseye 专属的 GPU/硬解支持](/docs/products/orangepi-4-pro/guide/display)。
:::

## 下一步

- [MIPI 摄像头（OV13850 / IMX219）](/docs/products/orangepi-4-pro/guide/camera)
- [常用软件安装（OpenCV / Docker 等）](/docs/products/orangepi-4-pro/guide/software)
- [硬件规格](/docs/products/orangepi-4-pro/basics/hardware-specs)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
