# 文档写作手册

> 写香橙派文档时照着这份文件做。纯写作操作层面:格式、模板、组件、好坏示例。
> 项目级约定(环境、构建命令、章节规划)见 `AGENTS.md`。

---

## 写之前:两件事

1. 确认目标文件已存在(27 篇骨架都在 `docs/` 下),**不要新建文件**,直接改现有的
2. 看一眼同章节其他文档的风格,保持一致

---

## 一、文件标准格式

每篇文档开头必须是这段,一个字段都不能少:

````markdown
---
title: 系统镜像烧录
description: 下载系统镜像并写入 TF 卡、U 盘或 NVMe 硬盘,本文说明完整操作步骤。
slug: flash-image
sidebar_position: 2
---

# 系统镜像烧录

正文从这里开始。
````

**四个字段的写法:**

| 字段 | 写法要求 |
| --- | --- |
| `title` | 中文标题,与下面的一级标题**完全一致** |
| `description` | 一句话概括这篇解决什么问题,写 20-40 字 |
| `slug` | **纯英文小写+连字符**,见下方对照表 |
| `sidebar_position` | 数字,与文件名前的序号一致 |

### slug 对照表(27 篇全覆盖)

slug 是 URL 的一部分,**必须用英文**,写中文会导致整站链接失效。

| 章节 | 文件名 | slug |
| --- | --- | --- |
| **快速入门** | 01-开箱与配件.md | `unboxing` |
| | 02-系统镜像烧录.md | `flash-image` |
| | 03-首次启动与登录.md | `first-boot` |
| | 04-网络配置.md | `network` |
| | 05-系统更新与软件源.md | `apt-sources` |
| **硬件参考** | 01-开发板概览.md | `overview` |
| | 02-规格参数.md | `specifications` |
| | 03-40Pin引脚图.md | `gpio-pinout` |
| | 04-板载接口说明.md | `onboard-interfaces` |
| | 05-扩展板与配件.md | `accessories` |
| **外设与扩展** | 01-GPIO.md | `gpio` |
| | 02-I2C.md | `i2c` |
| | 03-SPI.md | `spi` |
| | 04-UART.md | `uart` |
| | 05-PWM.md | `pwm` |
| | 06-ADC.md | `adc` |
| **系统开发** | 01-开发环境准备.md | `setup` |
| | 02-交叉编译环境.md | `cross-compile` |
| | 03-编译U-Boot.md | `build-uboot` |
| | 04-编译内核.md | `build-kernel` |
| | 05-设备树DTS.md | `device-tree` |
| | 06-Buildroot构建系统.md | `buildroot` |
| | 07-驱动开发入门.md | `driver-basics` |
| **参考资料** | 01-常用命令速查.md | `commands` |
| | 02-常见问题FAQ.md | `faq` |
| | 03-资源下载.md | `downloads` |
| **社区与贡献** | 01-如何贡献.md | `contributing` |
| | 02-问题反馈.md | `report-issue` |

如果确实需要新增文档,slug 用同样的英文短横线风格,`sidebar_position` 用该章节内不重复的数字。

---

## 二、站内链接

**只能用「绝对路径 + slug」这一种写法。**

正确:
```markdown
烧录完成后参考 [首次启动与登录](/docs/getting-started/first-boot),
外设接线见 [GPIO 基础使用](/docs/peripherals/gpio)。
```

错误(会让构建失败):
```markdown
[首次启动](/docs/getting-started/03-首次启动与登录.md)   ← 带了 .md
[首次启动](./getting-started/03-首次启动与登录.md)      ← 相对路径
[首次启动](/docs/getting-started/03-首次启动与登录)     ← 用了文件名
[首次启动](/docs/getting-started/first-boot)            ← 少了目录,这条是对的
```

外链直接用完整地址:
```markdown
官方资料见 [香橙派官网](http://www.orangepi.cn)。
```

---

## 三、常用组件速查

这些是 Docusaurus 内置的,直接复制用。

### 提示框

````markdown
:::tip 提示
新装系统后建议先执行一次 `sudo apt update`。
:::

:::warning 注意
`dd` 命令会覆盖目标设备上的全部数据,执行前务必确认设备名。
:::

:::danger 危险
以下操作会擦除 NVMe 硬盘上的所有分区,仅在你确认不需要保留数据时使用。
:::
````

可选类型:`note` `tip` `info` `warning` `danger`。标题可省略,如 `:::warning` 单独一行。

**该用哪个:**

| 场景 | 用哪个 |
| --- | --- |
| 补充说明、延伸知识 | `:::note` |
| 实用小技巧、推荐做法 | `:::tip` |
| 背景信息、原理说明 | `:::info` |
| **可能损坏设备、写错数据** | `:::warning` |
| **不可逆操作、必读警告** | `:::danger` |

### 命令代码块

````markdown
```bash
sudo apt update && sudo apt upgrade -y
```

```bash title="查看当前内核版本"
uname -a
```

```python title="GPIO 闪烁示例"
import time
# ...
```

```ini title="/etc/network/interfaces"
auto eth0
iface eth0 inet static
```
````

**语言标注对照:** `bash` `shell` `python` `c` `cpp` `ini` `yaml` `json` `text`

用 `title="..."` 说明代码块用途,尤其是命令类内容,读者不用猜这是在干什么。

### 表格

硬件参数、命令速查一律用表格,不要用空格对齐的纯文本。

```markdown
| 引脚号 | 功能 | 电压 | 说明 |
| --- | --- | --- | --- |
| 3 | I2C0_SDA | 3.3V | I2C 数据线 |
| 5 | I2C0_SCL | 3.3V | I2C 时钟线 |
```

### 折叠区域

大段可选内容(完整日志、冗长输出)放折叠里,避免淹没正文。

````markdown
<details>
<summary>点击查看完整编译日志</summary>

```text
...日志内容...
```

</details>
````

### 代码高亮

行内代码用反引号包裹:命令、文件路径、参数、配置项、寄存器名。

```markdown
执行 `sudo armbian-config` 进入配置菜单,修改 `/etc/network/interfaces`。
```

---

## 四、文档骨架模板

按文档类型选一个,填空即可。

### 教程类(快速入门、外设实操)

````markdown
---
title: XXX
description: 一句话说明这篇解决什么问题。
slug: xxx
sidebar_position: N
---

# XXX

一句话导语:这篇文档解决什么问题,读者读完能做什么。

## 准备工作

- 需要准备:
  - 硬件:XXX
  - 软件:`sudo apt install XXX`
  - 权限:root 或 sudo

## 操作步骤

### 1. XXX

说明这一步的目的,然后给命令。

```bash
命令
```

输出示例:

```text
预期输出
```

### 2. XXX

同上。

## 验证

怎么确认这一步成功了。

```bash
验证命令
```

## 常见问题

**问题:XXX 报错怎么办?**
原因:XXX
解决:

```bash
命令
```

## 相关文档

- [相关文档一](/docs/xxx/yyy)
- [相关文档二](/docs/xxx/zzz)
````

### 速查表类(命令速查、规格参数)

````markdown
---
title: XXX
description: 一句话说明。
slug: xxx
sidebar_position: N
---

# XXX

导语。

## 分类标题

| 命令 | 作用 |
| --- | --- |
| `uname -a` | 查看内核与系统信息 |
| `df -h` | 查看磁盘使用情况 |

## 分类标题

同上。
````

### 解答类(FAQ)

````markdown
---
title: XXX
description: 一句话说明。
slug: xxx
sidebar_position: N
---

# XXX

导语。

## Q:标题就是问题

**现象:**

```text
用户看到的实际表现
```

**原因:**

为什么会出现。

**解决:**

```bash
命令
```

## Q:另一个问题

同上结构。
````

---

## 五、好坏对比

### 导语

不要:
```markdown
# GPIO 基础使用

GPIO 是一种通用的输入输出接口。
```
(等于没说,读者不知道这篇能帮他干什么)

要:
```markdown
# GPIO 基础使用

本文介绍如何使用香橙派 40Pin 排针上的 GPIO 引脚控制 LED、按键等简单外设,
包含 sysfs 和 libgpiod 两种方式,并提供可直接运行的 Python 示例。
```

### 命令说明

不要:
```markdown
使用 `dd` 命令烧录镜像。
```
(读者不知道 dd 是什么、参数含义、如何确认设备)

要:
```markdown
用 `dd` 把镜像写入 TF 卡。`if` 指定源文件,`of` 指定目标设备,`bs` 是块大小:

```bash
sudo dd if=OrangePi_5_*.img of=/dev/sdb bs=4M status=progress conv=fsync
```

:::warning 执行前务必确认设备名
插着 U 盘时 `sdb` 可能不是 TF 卡。用 `lsblk` 确认容量与型号,写错会覆盖其他磁盘数据。
:::
```

### 参数与数值

不要:
```markdown
GPIO 引脚电压为 3.3V,可以安全使用。
```
(哪个型号?为什么安全?读者无法判断是否适用于自己的板子)

要:
```markdown
:::note 适用型号
40Pin 排针 I/O 电压为 3.3V,适用于 RK3588S(RK3566 平台电压不同,请以对应型号官方资料为准)。
:::

所有 I/O 均为 3.3V 逻辑,**不要接入 5V 信号**,否则可能损坏 SoC。
```

### 不确定的内容

不要:
```markdown
引脚 11 是 SPI1_SCLK。
```
(如果记错了,用户照着接线会损坏硬件)

要:
```markdown
| 11 | SPI1_SCLK / GPIO17 | 3.3V | SPI 时钟,复用功能 |
```

:::note 待核实
40Pin 引脚复用表请以官方 Wiki 为准,不同版本资料可能有差异:
http://www.orangepi.cn
:::
```

### 写代码示例

不要:
```markdown
```python
# GPIO 操作代码
```
```
(没头没尾,复制不能运行)

要:
```markdown
安装依赖:

```bash
sudo apt install -y python3-libgpiod
```

完整示例,LED 接在 GPIO 17 上:

```python title="GPIO 闪烁示例"
import gpiod
import time

LED_PIN = 17

with gpiod.Chip("/dev/gpiochip0") as chip:
    led = chip.get_output(LED_PIN)
    while True:
        led.set_value(0)
        time.sleep(0.5)
        led.set_value(1)
        time.sleep(0.5)
```

运行:

```bash
sudo python3 led_blink.py
```
````

---

## 六、写作原则

**先给结论。** 读者带着问题来查,把命令、答案放前面,原理放后面。

**步骤可复现。** 命令完整、能直接复制。不要出现「其他参数类似」「详见官方文档」就完事。

**解释为什么。** 命令给用法之外,说明参数含义、为什么需要这一步、什么情况下会出错。

**假设读者没基础。** 快速入门章节要假设读者第一次接触开发板;但同一篇文章里不用反复解释已经讲过的概念。

**术语首次出现给全称。** 例如「GPIOTOP(General Purpose Input/Output,通用输入输出)」。

**不写环境相关的内容。** 具体 IP、端口占用、服务器路径这些属于部署,不属于用户文档。

---

## 七、事实准确性(红线)

香橙派各型号 SoC 不同,**参数不能混用**:

| 型号 | SoC |
| --- | --- |
| Orange Pi 5 / 5 Plus | RK3588S |
| Orange Pi 3B / 3B Plus | RK3566 |
| Orange Pi Zero 3 | 全志 H618 |

**铁律:**

1. **不编造数字。** 引脚号、电压、寄存器地址、defconfig 名称、编译参数——没把握就去查 http://www.orangepi.cn,查不到就标「待核实」。**凭印象写一个看起来很像的数字,是这份工作最严重的错误。**
2. **型号差异显式标注。** 凡涉及可能因型号而异的参数,写清适用型号,或加 `:::note 适用型号`。
3. **危险操作必须加警告框。** 以下场景强制 `:::warning` 或 `:::danger`:
   - `dd`、`mkfs` 等覆盖/擦除存储设备的命令
   - 修改设备树、内核参数、引导分区
   - 涉及供电电压、引脚电压的接线说明
   - 短接线缆、拆装硬件
4. **占位内容显式标注。** 无法确认的部分保留 `:::note 待核实`,不要用模糊表述蒙混过去。

---

## 八、写完必做

### 1. 自查

- [ ] frontmatter 四个字段齐全,`slug` 是纯英文
- [ ] 一级标题与 `title` 一致
- [ ] 站内链接是 `/docs/章节/slug` 格式
- [ ] 命令块有语言标注,能直接复制运行
- [ ] 代码示例有接线说明、有安装依赖、有运行方式
- [ ] 危险操作有警告框
- [ ] 数值类内容有依据,不确定的标了「待核实」
- [ ] 表格格式正确,分隔线完整
- [ ] 没有编造的图片路径
- [ ] 删掉了原有的 `:::note 待补充` 占位块

### 2. 构建验证

```bash
cd /opt/mcsmanager/daemon/data/InstanceData/e0fbfa9adf5549e0953ef6a8108f1f3c
npm run build
```

必须看到 `[SUCCESS] Generated static files in "build".`

出现 `Docusaurus found broken links!` 说明链接或 slug 有问题,错误信息会指出具体是哪页的哪个链接,**必须修复后才能算完成**。

### 3. 本地预览

```bash
./start.sh 3100
```

浏览器打开 http://localhost:3100 检查排版效果。

> 3000 端口被本机其他应用占用,务必换端口。

### 4. 提交

```bash
git add docs/
git commit -m "docs: 完善 XXX 文档"
```

---

## 九、常见问题

| 问题 | 原因 | 解决 |
| --- | --- | --- |
| 构建报 broken links | 链接用了中文文件名或相对路径 | 改成 `/docs/章节/slug` |
| 页面 URL 出现 `%E5%BC%80` | 缺 slug 字段 | 补 ASCII slug |
| 路径出现 `.../getting-started/getting-started/x` | slug 带了目录前缀 | 只写文件名部分 |
| 侧边栏顺序错乱 | `sidebar_position` 缺失或与序号不一致 | 与文件名前序号对齐 |
| JSX 编译报错 | 正文里的 `<` `>` 被当成标签 | 用反引号包裹或转义 |
| 表格渲染异常 | 表头下缺 `---` 分隔行 | 检查分隔线 |

---

**官方资料:** http://www.orangepi.cn

拿不准的技术细节以官方资料为准,并在文档中标注来源。