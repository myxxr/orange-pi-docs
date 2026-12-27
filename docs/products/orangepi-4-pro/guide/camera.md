---
title: MIPI 摄像头（OV13850 / IMX219）
description: Orange Pi 4 Pro 连接 OV13850 与 IMX219 MIPI 摄像头的方法，以及用 v4l2_opencv_demo 的 C++ / Python 示例打开摄像头的步骤。
slug: camera
sidebar_position: 25
---

# MIPI 摄像头（OV13850 / IMX219）

Orange Pi 4 Pro 板载 **2 个 MIPI 摄像头接口（CAM1、CAM2）**，官方目前适配了两款 MIPI 摄像头：**1300 万像素的 OV13850** 和 **800 万像素的 IMX219**。本页整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.29 节。

:::note
根据官方 Linux 驱动适配情况，**CAM1、CAM2 驱动均为 OK，但 3A（自动对焦/自动曝光/自动白平衡）尚未适配**。另外建议使用 `1.0.6` 及之后的镜像，该版本更新记录中明确「支持通过 OpenCV 打开 OV13850 和 IMX219 MIPI 摄像头」。
:::

## 硬件连接

:::warning
**必须断电操作**：插拔 FPC 排线前先拔掉 Type-C 电源。MIPI 排线带方向且线芯细密，带电插拔或插反可能损坏摄像头或开发板。
:::

- **FPC 排线方向**：排线上标注 **`TOMB`** 的一端插入开发板摄像头接口，标注 **`TO CAMERA`** 的一端插入摄像头转接板。
- **摄像头转接板**有 3 个摄像头接口，同一时间只能接一个使用：
  - 1 号接口：接 OV13850 摄像头
  - 2 号接口：接 OV13855 摄像头
  - 3 号接口：未使用，忽略即可
- **开发板接口**：板上有 CAM1 和 CAM2 两个接口。官方手册中，IMX219 摄像头接在 **CAM1**，OV13850 摄像头接在 **CAM2**。

## 安装依赖与驱动

```bash
sudo apt install python3-pip python3-opencv libopencv-dev
sudo apt install python3-pybind11 python3-dev
```

加载摄像头驱动模块：

```bash
sudo modprobe vin_v4l2
```

确认摄像头设备节点（同时接两个摄像头时会看到两个节点，例如 `/dev/video0` 和 `/dev/video8`）：

```bash
ls /dev/video*
```

> 具体哪个 `/dev/videoX` 对应 CAM1 / CAM2 与摄像头型号，请以实际 `ls /dev/video*` 和测试结果为准，示例中使用的节点按需替换。

## 用 OpenCV 打开摄像头

官方镜像自带示例工程 `/opt/v4l2_opencv_demo/`，包含：

| 文件 | 说明 |
| --- | --- |
| `Makefile` | C++ 示例的编译规则 |
| `test_camera.cpp` | C++ 测试程序，用 OpenCV 实时预览摄像头 |
| `test_camera.py` | Python 示例程序 |
| `v4l2_camera.h` / `v4l2_camera.cpp` | `V4L2Camera` 类，封装初始化与帧采集 |
| `v4l2_camera_bind.cpp` | 用 pybind11 封装 `V4L2Camera` 供 Python 调用 |

### C++ 示例

```bash
cd /opt/v4l2_opencv_demo/
make clean && make
# 编译完成后生成 cam_test 可执行文件
ls cam_test
./cam_test /dev/video8     # 节点按实际设备修改
```

如果要修改采集分辨率，编辑 `test_camera.cpp` 中的：

```cpp
V4L2Camera cam(device_str, 640, 480);
```

修改后需要重新执行 `make` 编译。

### Python 示例

```bash
cd /opt/v4l2_opencv_demo/
make python_module
```

编辑 `test_camera.py` 设置摄像头节点和分辨率：

```python
cam = v4l2cam.V4L2Camera("/dev/video8", 640, 480)
```

然后运行：

```bash
python3 test_camera.py
```

:::tip
如果没有画面（打开设备失败），先确认 `ls /dev/video*` 中有对应节点、摄像头 FPC 排线方向正确且已插紧，再尝试更换 `/dev/videoX` 节点。
:::

## Android 系统说明

根据官方 Android 13 功能适配表：

- **CAM1**：正常。
- **CAM2**：**拍照花屏，录像正常**。
- Android 下使用 USB（UVC）摄像头时，可在官方工具中下载 `usbcamera.apk`，用 `adb install usbcamera.apk` 安装后打开使用，详见 [Android 13 使用说明](/docs/products/orangepi-4-pro/guide/android)。

## 下一步

- [显示与视频输出](/docs/products/orangepi-4-pro/guide/display)
- [音频输出与录音](/docs/products/orangepi-4-pro/guide/audio)
- [NPU 使用说明](/docs/products/orangepi-4-pro/guide/npu)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
