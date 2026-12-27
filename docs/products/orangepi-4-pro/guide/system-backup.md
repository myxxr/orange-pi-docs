---
title: 系统备份与根分区扩容
description: 使用官方 opi-bkimg 脚本备份当前 Linux 系统为可烧录镜像，以及 TF 卡 rootfs 自动扩容、禁止扩容、手动调整分区容量的方法。
slug: system-backup
sidebar_position: 22
---

# 系统备份与根分区扩容

本页解决两件事：**把已经配置好的系统整体备份成镜像**（换卡、迁移或还原），以及**管理 TF 卡上 rootfs 分区的大小**。内容整理自《Orange Pi 4 Pro 用户手册 v1.4》第 3.6 节与第 3.38 节。

## 首次启动自动扩容

Orange Pi 的 Linux 镜像只有一个 ext4 分区（没有单独的 BOOT 分区），烧录到 TF 卡后默认只占约 4GB。**第一次启动系统时会由 `orangepi-resize-filesystem.service` 调用 `orangepi-resize-filesystem` 脚本自动把 rootfs 分区扩展到整张 TF 卡**，无需手动操作。

启动完成后用下面的命令确认 rootfs 大小是否已接近 TF 卡实际容量：

```bash
df -h
```

:::note
`/dev/mmcblk0p1` 一行的 Size 与 TF 卡容量相符即表示自动扩容成功。只有第一次启动会自动执行，后续重启不会重复扩。
:::

## 用 opi-bkimg 备份整个系统

`opi-bkimg` 是 Orange Pi 提供的系统备份脚本，会把当前运行中的 Linux 系统完整备份成一个可烧录的镜像文件。官方镜像已预装该脚本；如果系统中没有，可从 [gitee.com/orangepi-xunlong/opi-bkimg](https://gitee.com/orangepi-xunlong/opi-bkimg) 获取。

:::warning
**备份前请确保系统中有足够剩余空间**（可用 `df -h` 查看），否则备份会失败。备份会生成与当前系统占用空间相当的镜像文件。
:::

:::note
在 Debian Bullseye 系统上建议先卸载 GPU 驱动再备份，否则可能在备份过程中出现系统崩溃或异常：

```bash
sudo service lightdm stop
sudo rmmod pvrsrvkm
```
:::

操作步骤：

1. 在开发板终端执行备份脚本：

```bash
sudo opi-bkimg
```

2. 脚本会先检查根文件系统大小并创建合适大小的镜像文件，再用 `rsync` 把系统数据复制到镜像中，期间会显示复制进度。
3. 看到 **`Backup completed`** 提示即备份结束，生成的镜像位于：

```bash
ls /mnt/
# backup.img
```

4. `/mnt/backup.img` 就是可烧录的完整系统镜像，传到电脑后按[烧录 Linux 镜像到 TF 卡](/docs/products/orangepi-4-pro/guide/flash-linux-windows)的方法写入 TF 卡即可恢复或迁移到另一张卡。

> 备份文件默认生成在 `/mnt` 下，如果 `/mnt` 挂载的是 TF 卡上的根分区，注意不要把它写到空间不足的分区上。建议备份完成后尽快把 `backup.img` 拷出到电脑或 U 盘保存。

## 禁止自动扩容

如果不想让系统第一次启动时占满整张 TF 卡（例如只想给系统分配一部分容量，剩余空间留给其他分区），可以在烧录后用 Ubuntu 电脑（Windows 不支持）在卡里放一个标记文件：

1. 把烧好镜像的 TF 卡插到 Ubuntu 电脑，系统通常会自动挂载 rootfs 分区（卷标一般为 `opi_root`）。
2. 切换到 root 并进入 TF 卡根分区的 `root` 目录：

```bash
sudo -i
cd /media/<你的用户名>/opi_root/root
touch .no_rootfs_resize
```

3. 安全卸载并拔出 TF 卡，插回开发板启动。系统检测到 `/root/.no_rootfs_resize` 后就不会自动扩容，此时 `df -h` 看到的根分区约为 4GB。

需要**恢复自动扩容**时，在开发板的 Linux 系统中执行（root 用户）：

```bash
rm /root/.no_rootfs_resize
systemctl enable orangepi-resize-filesystem.service
reboot
```

重启后根分区就会再次扩展到整张 TF 卡。

## 用 gparted 手动扩容 / 缩容

把 TF 卡插到 Ubuntu 电脑，用 gparted 可以精确控制 rootfs 大小（需要先按上一节禁用自动扩容）。

```bash
sudo apt install -y gparted
sudo gparted
```

1. 打开 gparted 后，在右上角选择你的 TF 卡。
2. 选中 rootfs 分区（通常为 `/dev/sdc1` 之类），如果已挂载，先右键 **Unmount**。
3. 右键选择 **Resize/Move**，拖动分区边界或在 **New size (MiB)** 中填写目标大小，点击 **Resize/Move**。
4. 点击工具栏的绿色勾「应用全部操作」，再点 **Apply** 等待完成。
5. 关闭 gparted，安全弹出 TF 卡插回开发板，进入系统后用 `df -h` 核对容量与设置一致即成功。

:::warning
**缩容前先备份**：缩小分区有丢数据的风险，尤其根分区已使用空间接近目标大小时。需要备份系统时，手册建议先按上面的方法把 rootfs 缩小到略大于已用空间，再用备份工具制作镜像。
:::

## 常见问题

| 现象 | 处理方式 |
| --- | --- |
| `df -h` 根分区还是只有 4GB | 确认 `/root/.no_rootfs_resize` 不存在；执行 `sudo systemctl status orangepi-resize-filesystem.service` 查看服务是否执行过 |
| 备份时报空间不足 | 清理无用文件，或把系统迁移到更大的 TF 卡 / eMMC / NVMe 后再备份 |
| 找不到 `opi-bkimg` 命令 | 从官方仓库 [gitee.com/orangepi-xunlong/opi-bkimg](https://gitee.com/orangepi-xunlong/opi-bkimg) 下载后放入系统并加执行权限 |
| gparted 中分区无法调整 | 先卸载（Unmount）该分区，或确认已写入 `.no_rootfs_resize` 并换到 Ubuntu 电脑操作 |

## 下一步

- [烧写 Linux 镜像到 eMMC 与 SPI Flash + NVMe](/docs/products/orangepi-4-pro/guide/flash-linux-emmc-nvme)
- [存储与启动介质](/docs/products/orangepi-4-pro/guide/storage)
- [镜像烧录总览](/docs/products/orangepi-4-pro/guide/flashing)
