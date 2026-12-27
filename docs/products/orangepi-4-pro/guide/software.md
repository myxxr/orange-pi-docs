---
title: 常用软件安装
description: Orange Pi 4 Pro 官方 Linux 镜像启用 Docker、安装 Home Assistant / OpenCV / 宝塔面板 / Qt / ROS 2、更换 pip 源以及安装内核头文件的步骤。
slug: software
sidebar_position: 31
---

# 常用软件安装

Orange Pi 官方 Linux 镜像已预置了不少常用脚本和工具（`enable_docker.sh`、`install_qt.sh`、`install_ros.sh`、`install_bt_panel.sh` 等），在开发板上直接执行脚本即可安装。本页整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.21～3.28 节的常用软件部分。

:::note
以下命令均以官方 Ubuntu 22.04 / Debian 12 / Debian 11 镜像为前提；脚本名称和默认版本随镜像更新可能有变化，以系统中实际存在的脚本与提示为准。安装前建议先 `sudo apt update` 并确保网络畅通。
:::

## Docker

官方 Linux 镜像**已预装 Docker，但服务默认没有开启**。执行下面的脚本启用 Docker 服务，之后重启系统也会自动启动：

```bash
enable_docker.sh
```

测试 Docker 是否可用：

```bash
docker run hello-world
```

如果提示 permission denied，把当前用户加入 `docker` 用户组（需要退出重新登录或重启生效）：

```bash
sudo usermod -aG docker $USER
```

## Python 与 pip 源

- **Ubuntu 22.04（jammy）** 默认 Python 3.10，**Debian 12（bookworm）** 默认 Python 3.11。
- 需要更高版本时可以源码编译安装（以下以 Python 3.9.10 为例，其他版本同理）：

```bash
sudo apt-get update
sudo apt-get install -y build-essential zlib1g-dev libncurses5-dev \
  libgdbm-dev libnss3-dev libssl-dev libsqlite3-dev libreadline-dev \
  libffi-dev curl libbz2-dev

wget https://www.python.org/ftp/python/3.9.10/Python-3.9.10.tgz
tar xvf Python-3.9.10.tgz
cd Python-3.9.10
./configure --enable-optimizations
make -j4
sudo make altinstall
python3.9 --version
/usr/local/bin/python3.9 -m pip install --upgrade pip
```

> 编译 Python 大约需要半小时左右；使用 `make altinstall` 避免覆盖系统自带 `python3`。

**永久更换 pip 源为清华源**（加快 `pip3 install` 速度）：

```bash
sudo apt-get update
sudo apt-get install -y python3-pip
mkdir -p ~/.pip
cat > ~/.pip/pip.conf <<EOF
[global]
timeout = 6000
index-url = https://pypi.tuna.tsinghua.edu.cn/simple
trusted-host = pypi.tuna.tsinghua.edu.cn
EOF
```

临时使用国内源安装某个包：

```bash
pip3 install <包名> -i https://pypi.tuna.tsinghua.edu.cn/simple --trusted-host pypi.tuna.tsinghua.edu.cn
```

## OpenCV

```bash
sudo apt-get update
sudo apt-get install -y libopencv-dev python3-opencv
python3 -c "import cv2; print(cv2.__version__)"
```

官方镜像通过 apt 安装的 OpenCV 版本：Ubuntu 22.04 为 `4.5.4`，Debian 12 为 `4.6.0`。配合 MIPI 摄像头使用见 [MIPI 摄像头（OV13850 / IMX219）](/docs/products/orangepi-4-pro/guide/camera)。

## Home Assistant

Home Assistant 通过 Python 虚拟环境安装。先按上一节把 pip 源换成国内源。

```bash
# Ubuntu 22.04 依赖
sudo apt-get update
sudo apt-get install -y python3 python3-dev python3-venv python3-pip \
  libffi-dev libssl-dev libjpeg-dev zlib1g-dev autoconf build-essential \
  libopenjp2-7 libtiff5 libturbojpeg0-dev tzdata
```

```bash
# Debian 12 依赖（无 libtiff5）
sudo apt-get update
sudo apt-get install -y python3 python3-dev python3-venv python3-pip \
  libffi-dev libssl-dev libjpeg-dev zlib1g-dev autoconf build-essential \
  libopenjp2-7 libturbojpeg0-dev tzdata
```

Ubuntu 22.04 自带 Python 3.10、Debian 12 自带 Python 3.11，无需另外编译 Python 3.9。创建虚拟环境并安装：

```bash
sudo mkdir /srv/homeassistant
sudo chown orangepi:orangepi /srv/homeassistant
cd /srv/homeassistant
python3 -m venv .
source bin/activate
python3 -m pip install wheel
pip3 install homeassistant
hass -v
```

首次运行 `hass -v` 会下载并缓存依赖，可能等待几分钟；完成后在浏览器访问 `http://<开发板IP>:8123`。

## 宝塔 Linux 面板

宝塔面板安装程序需要较大的 `/tmp` 空间，官方步骤先给 `/tmp` 扩到 2GB：

```bash
sudo sed -i 's/nosuid/&,size=2G/' /etc/fstab
sudo reboot
# 重启后确认
df -h | grep /tmp
```

然后运行官方镜像自带的安装脚本：

```bash
sudo install_bt_panel.sh
```

按提示输入 `y` 安装到 `/www`，整个过程约需 30 分钟（视网速而定）。安装完成后终端会打印面板地址、用户名和密码，浏览器打开即可登录；首次登录需要按提示绑定宝塔账号。更多资料见宝塔官网 [www.bt.cn](https://www.bt.cn)。

## Qt（Qt5 + Qt Creator）

官方镜像提供了安装脚本：

```bash
install_qt.sh
qtcreator
```

脚本会安装 Qt5 与 Qt Creator 并打印 Qt 版本（Ubuntu 22.04 自带 Qt `5.15.3`，Debian 12 为 `5.15.8`）。

安装后如遇到 Qt Creator 代码模型问题，可在 `Help → About Plugins...` 中取消勾选 `ClangCodeModel` 并重启 Qt Creator，确保使用 GCC 编译器（Debian 12 可跳过）。在欢迎页打开示例项目，点击 Configure Project 后点左下角绿色三角即可编译运行。

## ROS 2 Humble（Ubuntu 22.04）

```bash
install_ros.sh ros2
```

安装完成后脚本会自动执行 `ros2 -h`。运行官方测试脚本验证发布/订阅是否正常：

```bash
test_ros.sh
# [INFO] [talker]: Publishing: 'Hello World: 1'
# [INFO] [listener]: I heard: [Hello World: 1]
```

打开 RViz2：

```bash
source /opt/ros/humble/setup.bash
ros2 run rviz2 rviz2
```

## 内核头文件与内核模块编译

官方 Linux 镜像默认自带内核头文件 deb 包，位于 `/opt/`：

```bash
ls /opt/linux-headers*
# /opt/linux-headers-xxx-sun60iw2_x.x.x_arm64.deb
sudo dpkg -i /opt/linux-headers*.deb
ls /usr/src
```

安装后 `/usr/src/` 下会出现 `linux-headers-5.15.147-sun60iw2` 这类目录。镜像还自带一个 hello 内核模块示例 `/usr/src/hello`，可直接编译验证：

```bash
cd /usr/src/hello
sudo make
ls *.ko            # hello.ko
sudo insmod hello.ko
dmesg | grep "Hello"
# Hello Orange Pi -- init
sudo rmmod hello
dmesg | grep "Hello"
# Hello Orange Pi -- exit
```

:::tip
自己编译内核或驱动时，内核版本必须与开发板当前运行的内核一致（用 `uname -a` 查看，例如 `5.15.147-sun60iw2`）。自行编译内核的方法见[源码编译：Linux SDK 与 Android 13](/docs/products/orangepi-4-pro/guide/sdk-build)。
:::

## 下一步

- [NPU 使用（模型转换与板端部署）](/docs/products/orangepi-4-pro/guide/npu)
- [源码编译：Linux SDK 与 Android 13](/docs/products/orangepi-4-pro/guide/sdk-build)
- [系统更新与软件源](/docs/products/orangepi-4-pro/guide/os-update)
- [常见问题 FAQ（4 Pro）](/docs/products/orangepi-4-pro/guide/faq)
