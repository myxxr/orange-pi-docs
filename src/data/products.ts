export type ProductStatus = 'ready' | 'wip';

export type Product = {
  name: string;
  to: string;
  status: ProductStatus;
  summary: string;
  image: string;
};

export type ProductGroup = {
  label: string;
  description: string;
  products: Product[];
  /** 子系列(如数字系列下的 Orange Pi 6 / 5 / 4 / 3 系列) */
  children?: ProductGroup[];
};

/**
 * 产品目录(首页产品卡片与导航系列菜单共用),按系列分组。
 * 数字系列下再分 Orange Pi 6 / 5 / 4 / 3 系列。
 * 参数来源:香橙派官网参数页、官方 Wiki 与用户手册,详见各产品页。
 */
export const PRODUCT_GROUPS: ProductGroup[] = [
  {
    label: '数字系列',
    description: 'Orange Pi 3 / 4 / 5 / 6 系列开发板,按数字系列分组。',
    products: [],
    children: [
      {
        label: 'Orange Pi 6 系列',
        description: '此芯平台（CD8180 / P1）与 45 TOPS 端侧算力。',
        products: [
          {
            name: 'Orange Pi 6',
            to: '/docs/products/orangepi-6/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-6.webp',
            summary: '此芯 12 核平台,45 TOPS 综合算力,双 2.5G 与双 NVMe。',
          },
          {
            name: 'Orange Pi 6 Plus',
            to: '/docs/products/orangepi-6-plus/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-6-plus.webp',
            summary: '此芯 12 核平台,最高 64GB LPDDR5,双 5G 网口。',
          },
        ],
      },
      {
        label: 'Orange Pi 5 系列',
        description: 'RK3588 / RK3588S 平台。',
        products: [
          {
            name: 'Orange Pi 5 Ultra',
            to: '/docs/products/orangepi-5-ultra/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-5-ultra.png',
            summary: 'RK3588 八核,2.5G 网口、Wi-Fi 6E 与 HDMI 输入。',
          },
          {
            name: 'Orange Pi 5 Max',
            to: '/docs/products/orangepi-5-max/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-5-max.png',
            summary: 'RK3588 八核,2.5G 网口、Wi-Fi 6E 与双 HDMI 2.1。',
          },
          {
            name: 'Orange Pi 5 Pro',
            to: '/docs/products/orangepi-5-pro/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-5-pro.png',
            summary: 'RK3588S 八核,LPDDR5、Wi-Fi 5 与 M.2 NVMe / SATA。',
          },
          {
            name: 'Orange Pi 5 Plus',
            to: '/docs/products/orangepi-5-plus/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-5-plus.png',
            summary: 'RK3588 八核,双 2.5G 网口、双 HDMI 输出与 HDMI 输入。',
          },
          {
            name: 'Orange Pi 5B',
            to: '/docs/products/orangepi-5b/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-5b.png',
            summary: 'RK3588S 八核,板载 Wi-Fi 6、eMMC 与千兆网口。',
          },
          {
            name: 'Orange Pi 5',
            to: '/docs/products/orangepi-5/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-5.png',
            summary: 'RK3588S 八核,HDMI 2.1 8K 输出,26Pin 扩展口。',
          },
        ],
      },
      {
        label: 'Orange Pi 4 系列',
        description: 'RK3399 / 全志 A733 平台。',
        products: [
          {
            name: 'Orange Pi 4A',
            to: '/docs/products/orangepi-4a/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-4a.jpeg',
            summary: '全志 T527 八核,2 TOPS NPU,支持 2GB/4GB 内存与 NVMe。',
          },
          {
            name: 'Orange Pi 4 Pro',
            to: '/docs/products/orangepi-4-pro/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-4-pro.webp',
            summary: '全志 A733 八核,LPDDR5、Wi-Fi 6 与完整上手指南。',
          },
          {
            name: 'Orange Pi 4 LTS',
            to: '/docs/products/orangepi-4-lts/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-4-lts.png',
            summary: 'RK3399/RK3399-T 六核,3GB/4GB 内存,可选 16GB eMMC。',
          },
          {
            name: 'Orange Pi 4B',
            to: '/docs/products/orangepi-4b/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-4b.png',
            summary: 'RK3399 六核 + 2.8 TOPS NPU,4GB LPDDR4,16GB eMMC。',
          },
          {
            name: 'Orange Pi 4',
            to: '/docs/products/orangepi-4/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-4.png',
            summary: 'RK3399 六核,双通道 4GB LPDDR4,HDMI + DP 输出。',
          },
        ],
      },
      {
        label: 'Orange Pi 3 系列',
        description: 'RK3566 / S905D3 / 全志 H6 平台。',
        products: [
          {
            name: 'Orange Pi 3B',
            to: '/docs/products/orangepi-3b/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-3b.png',
            summary: 'RK3566 四核,板载 Wi-Fi 5,40Pin 扩展口。',
          },
          {
            name: 'Orange Pi 3 Plus',
            to: '/docs/products/orangepi-3-plus/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-3-plus.png',
            summary: 'S905D3 四核,1.2 TOPS NPU,板载千兆网口。',
          },
          {
            name: 'Orange Pi 3 LTS',
            to: '/docs/products/orangepi-3-lts/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-3-lts.png',
            summary: '全志 H6 四核,板载 8GB eMMC、Wi-Fi 5 与千兆网口。',
          },
          {
            name: 'Orange Pi 3',
            to: '/docs/products/orangepi-3/basics/overview',
            status: 'ready',
            image: '/img/products/orangepi-3.png',
            summary: '全志 H6 四核,PCIe 扩展,板载 Wi-Fi + 蓝牙。',
          },
        ],
      },
    ],
  },
  {
    label: 'AI 系列',
    description: '昇腾、鲲鹏、算能与海思平台的 AI 推理及推理解析产品。',
    products: [
      {
        name: 'Orange Pi AI Station',
        to: '/docs/products/orangepi-ai-station/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-ai-station.webp',
        summary: '昇腾 310 系列 176 TOPS,16 核 CPU,可独立运行。',
      },
      {
        name: 'Orange Pi AI Studio Pro',
        to: '/docs/products/orangepi-ai-studio-pro/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-ai-studio-pro.png',
        summary: 'USB4 外接双芯推理解析卡,352 TOPS,最高 192GB。',
      },
      {
        name: 'Orange Pi AI Studio',
        to: '/docs/products/orangepi-ai-studio/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-ai-studio.png',
        summary: 'USB4 外接推理解析卡,单颗 310P,176 TOPS。',
      },
      {
        name: 'Orange Pi AIpro（20T）',
        to: '/docs/products/orangepi-aipro-20t/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-aipro-20t.webp',
        summary: '昇腾 20 TOPS,双 2.5G 网口,支持 OpenHarmony。',
      },
      {
        name: 'Orange Pi AIpro（8T）',
        to: '/docs/products/orangepi-aipro-8t/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-aipro-8t.png',
        summary: '昇腾 8 TOPS,8/16GB 内存,支持 Ubuntu / openEuler。',
      },
      {
        name: 'Orange Pi Kunpeng Pro',
        to: '/docs/products/orangepi-kunpeng/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-kunpeng.png',
        summary: '鲲鹏生态 8 TOPS 开发板,openEuler 原生开发。',
      },
      {
        name: 'Orange Pi O1',
        to: '/docs/products/orangepi-o1/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-o1.webp',
        summary: '算能 BM1688,16 TOPS TPU,16 路视频解码与 4G/5G 扩展。',
      },
      {
        name: 'Orange Pi AIFLY',
        to: '/docs/products/orangepi-aifly/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-aifly.webp',
        summary: '海思 Hi3403 10.4 TOPS,5.2W 低功耗机载视觉板。',
      },
    ],
  },
  {
    label: 'RISC-V 系列',
    description: 'RISC-V 指令集架构开发板与 RISC-V 网络板。',
    products: [
      {
        name: 'Orange Pi RV2',
        to: '/docs/products/orangepi-rv2/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-rv2.png',
        summary: '开芯微 Ky X1 8 核 RISC-V,2 TOPS,双千兆网口。',
      },
      {
        name: 'Orange Pi RV',
        to: '/docs/products/orangepi-rv/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-rv.png',
        summary: '昉·惊鸿 JH7110 四核 RISC-V,4× USB3.0 与 NVMe。',
      },
      {
        name: 'Orange Pi R2S',
        to: '/docs/products/orangepi-r2s/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-r2s.webp',
        summary: 'Ky X1 RISC-V 四网口软路由板(2×1G + 2×2.5G)。',
      },
    ],
  },
  {
    label: 'CM 系列',
    description: '核心板(Compute Module)系列,可搭配官方底板或集成到终端产品。',
    products: [
      {
        name: 'Orange Pi CM4',
        to: '/docs/products/orangepi-cm4/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-cm4.png',
        summary: 'RK3566 核心板,0.8 TOPS NPU,55×40mm。',
      },
      {
        name: 'Orange Pi CM5',
        to: '/docs/products/orangepi-cm5/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-cm5.png',
        summary: 'RK3588S 核心板,6 TOPS NPU,3×100Pin 连接器,可选 CM5 Base 底板。',
      },
    ],
  },
  {
    label: 'Zero 系列',
    description: '小尺寸 Zero 开发板系列。',
    products: [
      {
        name: 'Orange Pi Zero 4',
        to: '/docs/products/zero-4/basics/overview',
        status: 'ready',
        image: '/img/products/zero-4.webp',
        summary: '全志 A733 八核,3 TOPS NPU,千兆网口与 Wi-Fi 6,50×55mm。',
      },
      {
        name: 'Orange Pi Zero 3W',
        to: '/docs/products/zero-3w/basics/overview',
        status: 'ready',
        image: '/img/products/zero-3w.webp',
        summary: '全志 A733 八核,3 TOPS NPU,Wi-Fi 6 + BT 5.4,65×32mm。',
      },
      {
        name: 'Orange Pi Zero 3',
        to: '/docs/products/zero-3/basics/overview',
        status: 'ready',
        image: '/img/products/zero-3.png',
        summary: '50×55mm 小尺寸,板载 Wi-Fi 5 与千兆网口。',
      },
      {
        name: 'Orange Pi Zero 2W',
        to: '/docs/products/zero-2w/basics/overview',
        status: 'ready',
        image: '/img/products/zero-2w.png',
        summary: '30×65mm 超小尺寸,板载 Wi-Fi 5 与 16MB SPI Flash。',
      },
      {
        name: 'Orange Pi Zero 2',
        to: '/docs/products/zero-2/basics/overview',
        status: 'ready',
        image: '/img/products/zero-2.png',
        summary: '53×60mm 小尺寸,全志 H616、Wi-Fi 5 与千兆网口。',
      },
      {
        name: 'Orange Pi Zero LTS',
        to: '/docs/products/orangepi-zero-lts/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-zero-lts.png',
        summary: '全志 H2+ 四核,百兆网口与 Wi-Fi,低功耗版本。',
      },
      {
        name: 'Orange Pi Zero Plus 2',
        to: '/docs/products/orangepi-zero-plus-2/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-zero-plus-2.png',
        summary: '全志 H3 四核,Wi-Fi + 蓝牙与 8GB eMMC,45×46mm。',
      },
      {
        name: 'Orange Pi Zero Plus',
        to: '/docs/products/orangepi-zero-plus/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-zero-plus.png',
        summary: '全志 H5 四核,千兆网口与板载 Wi-Fi,46×48mm。',
      },
      {
        name: 'Orange Pi Zero',
        to: '/docs/products/orangepi-zero/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-zero.png',
        summary: '全志 H2+ 四核,45×46mm,百兆网口与 Wi-Fi。',
      },
    ],
  },
  {
    label: 'R1 系列',
    description: '双网口软路由与网络开发板。',
    products: [
      {
        name: 'Orange Pi R1 Plus LTS',
        to: '/docs/products/orangepi-r1-plus-lts/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-r1-plus-lts.png',
        summary: 'RK3328 四核,双千兆网口与 16MB SPI Flash,软路由优选。',
      },
      {
        name: 'Orange Pi R1 Plus',
        to: '/docs/products/orangepi-r1-plus/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-r1-plus.png',
        summary: 'RK3328 四核,双千兆网口,1GB 内存,支持 OpenWRT。',
      },
      {
        name: 'Orange Pi R1',
        to: '/docs/products/orangepi-r1/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-r1.png',
        summary: '全志 H2+ 四核,双百兆网口与板载 Wi-Fi。',
      },
    ],
  },
  {
    label: '经典系列',
    description: 'H2+ / H3 / H5 / A64 / RK3399 等经典型号。',
    products: [
      {
        name: 'Orange Pi 800',
        to: '/docs/products/orangepi-800/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-800.png',
        summary: 'RK3399 键盘电脑,4GB 内存 + 64GB eMMC。',
      },
      {
        name: 'Orange Pi Prime',
        to: '/docs/products/orangepi-prime/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-prime.png',
        summary: '全志 H5 四核,2GB 内存,千兆网口与 Wi-Fi+蓝牙。',
      },
      {
        name: 'Orange Pi Win Plus',
        to: '/docs/products/orangepi-win-plus/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-win-plus.png',
        summary: '全志 A64 四核 64 位,1GB/2GB 内存,千兆网口。',
      },
      {
        name: 'Orange Pi One Plus',
        to: '/docs/products/orangepi-one-plus/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-one-plus.png',
        summary: '全志 H6 四核,1GB 内存,千兆网口,68×48mm。',
      },
      {
        name: 'Orange Pi PC 2',
        to: '/docs/products/orangepi-pc-2/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-pc-2.png',
        summary: '全志 H5 四核 64 位,1GB 内存,千兆网口。',
      },
      {
        name: 'Orange Pi Lite 2',
        to: '/docs/products/orangepi-lite-2/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-lite-2.png',
        summary: '全志 H6 四核,板载 Wi-Fi + 蓝牙 4.1,69×48mm。',
      },
      {
        name: 'Orange Pi Plus 2E',
        to: '/docs/products/orangepi-plus-2e/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-plus-2e.png',
        summary: '全志 H3 四核,2GB 内存,16GB eMMC 与千兆网口。',
      },
      {
        name: 'Orange Pi PC Plus',
        to: '/docs/products/orangepi-pc-plus/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-pc-plus.png',
        summary: '全志 H3 四核,1GB 内存,8GB eMMC 与板载 Wi-Fi。',
      },
      {
        name: 'Orange Pi PC',
        to: '/docs/products/orangepi-pc/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-pc.png',
        summary: '全志 H3 四核,1GB 内存,百兆网口与 3 个 USB 口。',
      },
      {
        name: 'Orange Pi One',
        to: '/docs/products/orangepi-one/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-one.png',
        summary: '全志 H3 四核,512MB 内存,百兆网口,69×48mm。',
      },
      {
        name: 'Orange Pi Lite',
        to: '/docs/products/orangepi-lite/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-lite.png',
        summary: '全志 H3 四核,512MB 内存,板载 Wi-Fi。',
      },
    ],
  },
  {
    label: 'IoT 与扩展',
    description: 'IoT 通信板、AI 加速棒、FPGA 扩展板与配件。',
    products: [
      {
        name: 'Orange Pi MSOC',
        to: '/docs/products/orangepi-msoc/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-msoc.png',
        summary: '高云 GW5AT-138 FPGA 扩展板,搭配 Kunpeng Pro v1.2 使用。',
      },
      {
        name: 'Orange Pi 4G-IoT',
        to: '/docs/products/orangepi-4g-iot/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-4g-iot.png',
        summary: 'MT6737 四核,支持 4G 通信,GPS/Wi-Fi/蓝牙/FM。',
      },
      {
        name: 'Orange Pi 3G-IoT-A',
        to: '/docs/products/orangepi-3g-iot-a/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-3g-iot-a.png',
        summary: 'MT6572 双核,支持 3G 通信,GPS/Wi-Fi/蓝牙/FM。',
      },
      {
        name: 'Orange Pi 3G-IoT-B',
        to: '/docs/products/orangepi-3g-iot-b/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-3g-iot-b.png',
        summary: 'MT6572 双核,支持 3G 通信,与 A 版存储配置不同。',
      },
      {
        name: 'Orange Pi 2G-IoT',
        to: '/docs/products/orangepi-2g-iot/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-2g-iot.png',
        summary: 'RDA8810PL 单核,集成 256MB 内存,支持 2G 通信。',
      },
      {
        name: 'Orange Pi i96',
        to: '/docs/products/orangepi-i96/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-i96.png',
        summary: 'RDA8810PL 单核,256MB 内存,60×30mm 小尺寸。',
      },
      {
        name: 'Orange Pi RK3399',
        to: '/docs/products/orangepi-rk3399/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-rk3399.png',
        summary: 'RK3399 六核,2GB/4GB 内存,双频 Wi-Fi 与千兆网口。',
      },
      {
        name: 'Orange Pi AI Stick Lite',
        to: '/docs/products/orangepi-ai-stick-lite/basics/overview',
        status: 'ready',
        image: '/img/products/orangepi-ai-stick-lite.png',
        summary: 'Lightspeeur SPR2801S USB AI 加速棒,即插即用。',
      },
    ],
  },
];
