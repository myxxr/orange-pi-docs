# 香橙派文档站 - 内容编写规范(供 AI Agent 阅读)

> 本文件是给 AI Agent 看的写作说明书。**在编写或修改任何文档前请完整阅读本文件。**
>
> 只关心写文档时的坑?看 [`DOCS-GUIDE.md`](./DOCS-GUIDE.md),那份是纯注意事项清单。

---

## 一、项目概况

这是一个 **Docusaurus 3.10** 静态文档站,用于发布香橙派(Orange Pi)开发板的使用与开发文档。

| 项目 | 值 |
| --- | --- |
| 站点名称 | 香橙派文档 |
| 官方站点 | http://www.orangepi.cn |
| 语言 | 简体中文(zh-Hans) |
| 构建框架 | Docusaurus 3.10.2(TypeScript 配置) |
| Node 要求 | Node.js 20+(当前环境为 22.23.3) |
| npm 镜像 | https://registry.npmmirror.com(国内镜像) |

**技术栈说明:** Docusaurus 基于 React,文档使用 MDX(Markdown + JSX)语法。绝大多数情况下按纯 Markdown 写即可。

---

## 二、目录结构

> **2026-12 更新**:站点按 `docs/products/<slug>/` 统一产品目录结构,目前共 **61 款型号**(462 篇文档):数字系列 17(下分 Orange Pi 6/5/4/3 系列)、AI 系列 8(含 AI Station、AI Studio/Pro USB4 推理解析卡、AIpro 8T/20T、Kunpeng Pro、O1、AIFLY)、RISC-V 系列 3(RV2、RV、R2S)、CM 系列 2(CM4/CM5)、Zero 系列 9(含 Zero 4/3W)、R1 系列 3、经典系列 11、IoT 与扩展 8(含 MSOC FPGA 板)。产品元数据唯一位于 `src/data/products.ts`(支持 `children` 子系列)。主力型号(如 5/4 Pro/3/Zero 系)为 16+ 篇;新补充 14 款基于官方手册/参数页各写 8 篇(`basics/{overview,hardware-specs}` + 6 篇按产品特性定制的 `guide/` 页,如 AI Studio 的 USB4 驱动/监控、MSOC 的 Gowin IDE/FPGA 引脚表,非统一模板套写);其余 Wiki 老型号各 3 篇。`productsSidebar` 在 `sidebars.ts` 中显式生成。顶栏菜单:「数字系列」(4 个子系列分栏)、「AI 系列」、「CM 系列」、「Zero 系列」、「更多系列」(RISC-V/R1/经典/IoT 与扩展)。首页含醒目的「未经过人工全面校对」免责声明横幅与 QQ 反馈群 670714485。下方旧版目录树仅作历史参考;`peripherals/`、`development/` 已不存在。

```
docs/
├── index.mdx                    站点文档总览入口(自动生成,勿删)
├── getting-started/             快速入门
│   ├── _category_.json          章节配置(勿随意修改)
│   ├── 01-开箱与配件.md
│   ├── 02-系统镜像烧录.md
│   ├── 03-首次启动与登录.md
│   ├── 04-网络配置.md
│   └── 05-系统更新与软件源.md
├── hardware/                    硬件参考
│   ├── 01-开发板概览.md
│   ├── 02-规格参数.md
│   ├── 03-40Pin引脚图.md
│   ├── 04-板载接口说明.md
│   └── 05-扩展板与配件.md
├── peripherals/                 外设与扩展
│   ├── 01-GPIO.md
│   ├── 02-I2C.md
│   ├── 03-SPI.md
│   ├── 04-UART.md
│   ├── 05-PWM.md
│   └── 06-ADC.md
├── development/                 系统开发
│   ├── 01-开发环境准备.md
│   ├── 02-交叉编译环境.md
│   ├── 03-编译U-Boot.md
│   ├── 04-编译内核.md
│   ├── 05-设备树DTS.md
│   ├── 06-Buildroot构建系统.md
│   └── 07-驱动开发入门.md
├── reference/                   参考资料
│   ├── 01-常用命令速查.md
│   ├── 02-常见问题FAQ.md
│   └── 03-资源下载.md
└── community/                   社区与贡献
    ├── 01-如何贡献.md
    └── 02-问题反馈.md
```

### 文件命名规则

- 格式:`NN-中文标题.md`,`NN` 为两位数字,决定侧边栏排序
- 现有序号已被占用,**新增文档请使用 06、07 等后续序号**
- 文件名可含中文,不影响构建(原因见第三节 slug 规则)

### `_category_.json` 写法

每个章节目录下都有一个 `_category_.json`,它决定**侧边栏里这个章节怎么显示**,不是文档内容的一部分。

**本项目现有 6 个章节的配置:**

| 目录 | label | position | 生成的索引页路径 |
| --- | --- | --- | --- |
| `docs/getting-started/` | 快速入门 | 1 | `/docs/category/快速入门` |
| `docs/hardware/` | 硬件参考 | 2 | `/docs/category/硬件参考` |
| `docs/peripherals/` | 外设与扩展 | 3 | `/docs/category/外设与扩展` |
| `docs/development/` | 系统开发 | 4 | `/docs/category/系统开发` |
| `docs/reference/` | 参考资料 | 5 | `/docs/category/参考资料` |
| `docs/community/` | 社区与贡献 | 6 | `/docs/category/社区与贡献` |

**字段说明:**

```json
{
  "label": "快速入门",
  "position": 1,
  "link": {
    "type": "generated-index",
    "description": "从开箱到系统跑起来,第一次使用香橙派请从这里开始。"
  }
}
```

| 字段 | 必填 | 作用 |
| --- | --- | --- |
| `label` | 是 | 侧边栏里显示的章节名称 |
| `position` | 是 | 章节在侧边栏中的排序,数字小的排前面 |
| `link.type` | 否 | `generated-index` 会自动生成一个章节索引页;不写则章节标题不可点击 |
| `link.description` | 否 | 索引页上的说明文字,写一句话概括本章内容 |

**注意:**

1. **文件名固定为 `_category_.json`,改名就失效** — Docusaurus 只认这个名字
2. **新建章节时**:`label` 用中文,`position` 用现有 1-6 之外的数字(7、8…),`link.description` 写一句中文摘要
3. **调整章节顺序**只需改 `position`,不用动文件名
4. **想要索引页用 `generated-index`**;如果改用 `type: "doc"` 指向某个具体文档,就删掉 `link.description`(`description` 只对 `generated-index` 生效)
5. **新增文档不需要改这个文件** — 章节内的文档顺序由各文档自身的 `sidebar_position` 决定

**改 `_category_.json` 时只做局部修改**,别整文件重写,避免把别人的章节配置覆盖掉。

---

## 三、⚠️ 关键规则:必须写 ASCII slug

**这是本项目最容易出错的地方,务必遵守。**

每篇文档的 frontmatter 中**必须包含 `slug` 字段,且值只能是英文字母、数字和连字符,不允许包含中文或斜杠。**

原因:Docusaurus 默认会用文件名生成 URL。中文文件名会被转义成 `%E5%BC%80%E7%AE%B1...` 这样的 URL 编码,导致站内链接全部失效,构建直接报错 `Docusaurus found broken links!`。

现有文档的 slug 命名规则是「去章节前缀的英文短横线形式」:

| 文件名 | slug |
| --- | --- |
| `getting-started/01-开箱与配件.md` | `unboxing` |
| `getting-started/02-系统镜像烧录.md` | `flash-image` |
| `getting-started/03-首次启动与登录.md` | `first-boot` |
| `getting-started/04-网络配置.md` | `network` |
| `getting-started/05-系统更新与软件源.md` | `apt-sources` |
| `hardware/01-开发板概览.md` | `overview` |
| `hardware/02-规格参数.md` | `specifications` |
| `hardware/03-40Pin引脚图.md` | `gpio-pinout` |
| `hardware/04-板载接口说明.md` | `onboard-interfaces` |
| `hardware/05-扩展板与配件.md` | `accessories` |
| `peripherals/01-GPIO.md` | `gpio` |
| `peripherals/02-I2C.md` | `i2c` |
| `peripherals/03-SPI.md` | `spi` |
| `peripherals/04-UART.md` | `uart` |
| `peripherals/05-PWM.md` | `pwm` |
| `peripherals/06-ADC.md` | `adc` |
| `development/01-开发环境准备.md` | `setup` |
| `development/02-交叉编译环境.md` | `cross-compile` |
| `development/03-编译U-Boot.md` | `build-uboot` |
| `development/04-编译内核.md` | `build-kernel` |
| `development/05-设备树DTS.md` | `device-tree` |
| `development/06-Buildroot构建系统.md` | `buildroot` |
| `development/07-驱动开发入门.md` | `driver-basics` |
| `reference/01-常用命令速查.md` | `commands` |
| `reference/02-常见问题FAQ.md` | `faq` |
| `reference/03-资源下载.md` | `downloads` |
| `community/01-如何贡献.md` | `contributing` |
| `community/02-问题反馈.md` | `report-issue` |

**注意:** slug 只写文件名部分,**不要带目录前缀**。写 `slug: getting-started/unboxing` 会导致路径被重复拼接成 `/docs/getting-started/getting-started/unboxing`,链接同样会坏。正确写法是 `slug: unboxing`。

---

## 四、文档 frontmatter 格式

每篇文档开头必须是 YAML frontmatter,字段如下:

```markdown
---
title: 系统镜像烧录
description: 下载系统镜像并写入 TF 卡 / U 盘 / NVMe 硬盘。
slug: flash-image
sidebar_position: 2
---

# 系统镜像烧录

正文从这里开始...
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 页面标题,会显示在标签页和面包屑 |
| `description` | 是 | 页面摘要,用于 SEO,一句话概括内容 |
| `slug` | 是 | **URL 路径,必须 ASCII,见第三节** |
| `sidebar_position` | 是 | 侧边栏排序数字,与文件名前序号保持一致 |

**注意事项:**
- frontmatter 之后必须有一个一级标题 `# 标题`,内容与 `title` 一致
- 冒号后面要加空格(YAML 语法要求)
- 字段顺序建议保持与上例一致

---

## 五、站内链接写法

**必须使用绝对路径 + slug,不能用相对路径或文件名。**

正确:
```markdown
详见[系统镜像烧录](/docs/getting-started/flash-image)和 [40Pin 引脚图](/docs/hardware/gpio-pinout)
```

错误(会触发构建失败):
```markdown
[系统镜像烧录](./getting-started/02-系统镜像烧录.md)   ← 相对路径,会拼出错误 URL
[系统镜像烧录](/docs/getting-started/02-系统镜像烧录)     ← 用了文件名而非 slug
```

---

## 六、写作规范

### 语言与语气

- 全部使用**简体中文**
- 语气务实、直接,面向动手实践的开发者
- 避免营销式表达和空话,多用祈使句说明操作步骤

### 内容组织原则

- **先说结论,再展开**:读者通常是带着问题来查的,先给命令或答案
- **每篇文档要有明确目标**,开头一句话说明这篇解决什么问题
- **步骤要可复现**:给出完整命令、完整路径,不写「略」「自行搜索」
- **解释「为什么」**:命令不只给用法,必要时说明参数含义和注意事项

### 命令与代码

- 所有 shell 命令放进带语言标注的代码块:

````markdown
```bash
sudo apt update
```
````

- 常用语言标注:`bash`、`python`、`c`、`cpp`、`shell`
- 配置片段用对应语法标注:`ini`、`yaml`、`json`
- 提示用户替换的路径用尖括号标注:`<你的用户名>`
- 可执行文件、参数、路径用反引号包裹:`\`/dev/mmcblk0\``、`\`--port\``

### Docusaurus 内置组件

Docusaurus 提供了一些增强组件,善用能让文档更清晰:

**提示框**(用于警告、提醒):
````markdown
:::warning
操作前请务必确认设备节点,写错会导致系统无法启动。
:::
````
可用类型:`:::note`、`:::tip`、`:::info`、`:::warning`、`:::danger`

:::caution
实测确认:**`: 标签后面不能写任何文字**。`:::warning 注意`、`:::note 待补充` 这种写法都不会渲染,会原样输出成段落文字(形如 `<p>:::note 待补充 ...`)。

标签必须独占一行,内容换行后再写。需要标题效果就用加粗写在内容第一行:

````markdown
:::note
**待补充**
正文内容。
:::
````
:::

**表格**:硬件参数、命令对照等必须用表格呈现,不要用纯文本对齐。

**代码块标题**:用 `title` 属性说明用途(已实测可用)
````markdown
```bash title="查看当前内核版本"
uname -a
```
````

**折叠区域**(用于放置大段可选内容):
````markdown
<details>
<summary>点击展开完整日志</summary>

内容

</details>
````

**标题锚点**:Docusaurus 自动为标题生成锚点,可用于文内跳转

### 图片

- 图片放在 `static/img/` 下
- 引用时用绝对路径:`![引脚图](/img/docs/40pin-pinout.png)`
- **必须写 alt 文本**,格式:`![引脚图](/img/xxx.png)`
- 如果没有真实图片,**不要编造图片路径**,用表格或代码块代替,等有真实素材再补

### 表格写法

```markdown
| 功能 | 引脚号 | 说明 |
| --- | --- | --- |
| I2C0_SDA | 3 | I2C 数据线 |
| I2C0_SCL | 5 | I2C 时钟线 |
```

---

## 七、事实准确性要求(非常重要)

**这是硬件文档,错误信息会直接导致用户损坏硬件或无法启动。**

香橙派有多个型号,SoC 差异很大,写作时必须注意:

| 型号 | SoC | 架构 |
| --- | --- | --- |
| Orange Pi 5 Plus | RK3588 | ARM64(aarch64) |
| Orange Pi 5 | RK3588S | ARM64(aarch64) |
| Orange Pi 4 Pro | 全志 A733 | ARM64(aarch64) |
| Orange Pi 3B | RK3566 | ARM64(aarch64) |
| Orange Pi 3 Plus | AMLogic S905D3 | ARM64(aarch64) |
| Orange Pi Zero 3 | 全志 H618 | ARM64(aarch64) |

**必须遵守:**
1. **不要编造具体参数**。引脚号、电压值、寄存器地址、编译命令等,如果你没有把握,应当:
   - 查证官方资料 http://www.orangepi.cn
   - 或在文档中明确标注「以官方资料为准」「不同型号存在差异」
   - **绝对不要凭印象写看起来很像的数字**
2. **型号差异要显式说明**。例如 GPIO 电压在 RK3588 和 RK3566 上可能不同,必须写清楚适用型号
3. **危险操作必须加警告框**。涉及以下内容必须用 `:::warning` 或 `:::danger`:
   - 覆盖/擦除存储设备(`dd` 到 `/dev/sdX`、`mkfs`、烧录)
   - 修改设备树、内核参数
   - 供电电压、引脚电压
   - 短接线缆、拆装硬件
4. **占位内容要显式标注**。如果某部分内容你无法确认,保留提示框并用 `**待核实**` 开头的行,而不是填入猜测内容

---

## 八、各章节内容要点

以下是各文档的写作目标,供参考:

### getting-started(快速入门)
面向零基础用户,要假设读者没碰过 Linux 开发板。
- **开箱与配件**:必需配件清单(电源、TF 卡、散热)、如何辨别型号
- **系统镜像烧录**:镜像下载渠道、烧录工具选择(TF 卡/U 盘/NVMe)、逐步操作、验证烧录结果
- **首次启动与登录**:接线顺序、上电自检现象、默认账号密码、首次登录后必做设置(改密码、扩容)
- **网络配置**:有线静态 IP、WiFi 连接、SSH 远程登录
- **系统更新与软件源**:apt 换国内镜像、软件包管理常用命令、系统升级注意事项

### hardware(硬件参考)
以表格为主,提供速查信息。
- **开发板概览**:系列发展脉络、主板布局说明
- **规格参数**:SoC、CPU、GPU、内存、存储、接口的完整参数表
- **40Pin 引脚图**:核心文档,需完整引脚对照表(引脚号、功能、电压、复用)
- **板载接口说明**:HDMI、USB、网口、音频、MIPI、CSI 等接口说明
- **扩展板与配件**:扩展板型号与功能、散热、电源选型、存储选型

### peripherals(外设与扩展)
面向动手实践,**每篇都要有可直接运行的代码示例**。
- **GPIO**:sysfs 方式 + libgpiod 方式两种做法,LED 闪烁示例
- **I2C**:安装工具、总线扫描(i2cdetect)、读写示例(i2c-tools / Python smbus2)
- **SPI**:使能 SPI 控制器、配置 spidev、Python 读写示例
- **UART**:调试串口参数、扩展串口配置、收发示例
- **PWM**:配置 PWM 频率、LED 调光示例、舵机控制示例
- **ADC**:通道读取方法、Python 示例

每篇建议结构:原理说明 → 环境准备 → 命令/代码示例 → 常见问题

### development(系统开发)
面向嵌入式开发者,命令要完整可复现。
- **开发环境准备**:主机与开发板网络互通、SSH 配置、共享目录(samba/nfs)
- **交叉编译环境**:安装 aarch64 工具链、验证编译、环境变量配置
- **编译 U-Boot**:拉取源码、配置 defconfig、编译、部署到 SD 卡
- **编译内核**:源码获取、defconfig、编译、模块编译、安装
- **设备树 DTS**:DTS 结构说明、修改方法、dtb 编译与部署、生效验证
- **Buildroot**:配置、编译、产物说明、定制根文件系统
- **驱动开发入门**:字符设备模型、第一个内核模块、编译与加载

### reference(参考资料)
- **常用命令速查**:系统信息、网络、磁盘、进程、服务管理,分类表格
- **常见问题 FAQ**:启动失败、无显示、网络不通、外设不工作等,现象→原因→解决
- **资源下载**:官方镜像、源码、文档的下载入口与说明

### community(社区与贡献)
- **如何贡献**:fork、提 PR、文档改进流程
- **问题反馈**:提问模板、如何写高质量问题

---

## 九、构建与验证

**写完文档后必须执行构建验证:**

```bash
cd /opt/mcsmanager/daemon/data/InstanceData/e0fbfa9adf5549e0953ef6a8108f1f3c
npm run build
```

- 出现 `[SUCCESS] Generated static files in "build".` 表示通过
- 出现 `Docusaurus found broken links!` 说明链接或 slug 有问题,**必须修复**
- 出现 `Broken link on source page path = ...` 时,错误信息会指出是哪一页的哪个链接

**本地预览:**

```bash
# 注意:3000 端口已被机器上其他应用(new-api)占用,必须换端口
./start.sh 3100
```

访问 http://localhost:3100 查看效果,Docusaurus 支持热更新。

**提交变更:**

项目已初始化 Git 仓库,当前分支为 `main`。

```bash
git add docs/
git commit -m "docs: 完善 XXX 文档"
```

---

## 十、常见错误速查

| 错误现象 | 原因 | 解决 |
| --- | --- | --- |
| `Docusaurus found broken links!` | 链接用了中文文件名或相对路径 | 按第三节改为 ASCII slug,链接用 `/docs/xxx/slug` |
| 页面 URL 出现 `%E5%BC%80` | frontmatter 缺少 slug 字段 | 补上 ASCII slug |
| 路径出现 `/docs/getting-started/getting-started/x` | slug 带了目录前缀 | slug 只写文件名部分 |
| 侧边栏顺序错乱 | `sidebar_position` 缺失或重复 | 补上,与文件名前序号一致 |
| 侧边栏没有新文档 | 文件名序号重复或格式不对 | 用 `NN-标题.md` 格式,序号唯一 |
| 启动报端口占用 | 3000 端口被 new-api 占用 | 换端口,如 `./start.sh 3100` |
| JSX 语法报错 | Markdown 中误用 `<` `>` | 用反引号包裹,或转义 `\<` |

---

## 十一、交付检查清单

写完文档后逐项自查:

- [ ] frontmatter 四个字段齐全(title / description / slug / sidebar_position)
- [ ] slug 是纯 ASCII,不含中文和斜杠
- [ ] 正文开头有一级标题,与 title 一致
- [ ] 站内链接都用 `/docs/章节/slug` 格式
- [ ] 命令代码块有语言标注,可直接复制执行
- [ ] 危险操作加了 `:::warning` 或 `:::danger` 提示框
- [ ] 参数、引脚号等具体数值有来源依据,不确定的已标注「待核实」
- [ ] 图片有 alt 文本,没有编造的图片路径
- [ ] 表格格式正确,表头分隔线完整
- [ ] `npm run build` 通过,无 broken links

---

## 十二、给 Agent 的额外提示

1. **一次不要改太多文档**。建议按章节推进,每章完成后构建验证,避免错误累积。
2. **优先完善 getting-started 章节**,它是新用户入口,价值最高。
3. **写代码示例时优先用 Python**,香橙派用户用 Python 的比例高于 C,依赖也少。
4. **不要在文档里写死 IP 地址、端口占用这类环境相关信息**,那属于部署范畴,不属于用户文档。
5. **如果遇到不确定的技术细节,宁可标注「待核实」也不要猜测**。硬件文档里一个错误的引脚号可能直接损坏用户设备。
6. **保留 `_category_.json` 文件**,它们定义了侧边栏的章节名称、顺序和描述。除非要调整章节结构,否则不要改动。字段写法见第二节的「`_category_.json` 写法」。

---

**官方资料入口:** http://www.orangepi.cn

遇到确实无法确认的信息,以官方资料为准,并在文档中标注来源。