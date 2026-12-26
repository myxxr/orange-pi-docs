import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: '香橙派文档',
  tagline: 'Orange Pi 开发板使用与开发指南',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // 部署时改为你的站点地址
  url: 'https://myxxr.github.io',
  baseUrl: '/orange-pi-docs/',

  organizationName: 'myxxr',
  projectName: 'orange-pi-docs',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          // 请改成你的仓库地址,设为 undefined 可去掉"编辑此页"链接
          editUrl:
            'https://github.com/myxxr/orange-pi-docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/social-card.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '香橙派文档',
      logo: {
        alt: 'Orange Pi Logo',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '文档',
        },
        {to: '/docs/getting-started/unboxing', label: '快速开始', position: 'left'},
        {
          // 自定义产品系列菜单（顶栏铺开），见 src/theme/NavbarItem/ComponentTypes.tsx
          // 数字系列内部按 Orange Pi 5 / 4 / 3 系列再分组，菜单自动展开为三栏
          type: 'custom-productMenu',
          series: '数字系列',
          position: 'right',
        } as any,
        {
          type: 'custom-productMenu',
          series: 'CM 系列',
          position: 'right',
        } as any,
        {
          type: 'custom-productMenu',
          series: 'Zero 系列',
          position: 'right',
        } as any,
        {
          type: 'custom-productMenu',
          label: '更多系列',
          series: ['R1 系列', '经典系列', 'IoT 与扩展'],
          position: 'right',
        } as any,
        {
          href: 'http://www.orangepi.cn/',
          label: '官方网站',
          position: 'right',
        },
        {
          href: 'https://github.com/your-org/orange-pi-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '产品',
          items: [
            {label: 'Orange Pi 5 Ultra', to: '/docs/products/orangepi-5-ultra/basics/overview'},
            {label: 'Orange Pi 5 Max', to: '/docs/products/orangepi-5-max/basics/overview'},
            {label: 'Orange Pi 5 Pro', to: '/docs/products/orangepi-5-pro/basics/overview'},
            {label: 'Orange Pi 5 Plus', to: '/docs/products/orangepi-5-plus/basics/overview'},
            {label: 'Orange Pi 5B', to: '/docs/products/orangepi-5b/basics/overview'},
            {label: 'Orange Pi 5', to: '/docs/products/orangepi-5/basics/overview'},
            {label: 'Orange Pi CM5', to: '/docs/products/orangepi-cm5/basics/overview'},
            {label: 'Orange Pi CM4', to: '/docs/products/orangepi-cm4/basics/overview'},
            {label: 'Orange Pi 4 Pro', to: '/docs/products/orangepi-4-pro/basics/overview'},
            {label: 'Orange Pi 3B', to: '/docs/products/orangepi-3b/basics/overview'},
            {label: 'Orange Pi 3 Plus', to: '/docs/products/orangepi-3-plus/basics/overview'},
            {label: 'Orange Pi 3 LTS', to: '/docs/products/orangepi-3-lts/basics/overview'},
            {label: 'Orange Pi Zero 3', to: '/docs/products/zero-3/basics/overview'},
            {label: 'Orange Pi Zero 2W', to: '/docs/products/zero-2w/basics/overview'},
            {label: 'Orange Pi Zero 2', to: '/docs/products/zero-2/basics/overview'},
          ],
        },
        {
          title: '文档',
          items: [
            {label: '快速入门', to: '/docs/getting-started/unboxing'},
            {label: '硬件参考', to: '/docs/hardware/overview'},
            {label: '关于', to: '/docs/about'},
          ],
        },
        {
          title: '参考',
          items: [
            {label: '命令速查', to: '/docs/reference/commands'},
            {label: '常见问题', to: '/docs/reference/faq'},
            {label: '资源下载', to: '/docs/reference/downloads'},
          ],
        },
        {
          title: '社区',
          items: [
            {label: '如何贡献', to: '/docs/community/contributing'},
            {label: '问题反馈', to: '/docs/community/report-issue'},
            {label: '创客群', to: '/docs/community/maker-group'},
            {label: '官方网站', href: 'http://www.orangepi.cn/'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 香橙派文档. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
