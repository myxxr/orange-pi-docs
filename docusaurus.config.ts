import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import searchIndexPlugin from './plugins/search-index-plugin';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// 站点地址:默认用于自有服务器根路径部署;GitHub Pages 构建时通过环境变量覆盖为子路径
const siteUrl = process.env.SITE_URL || 'https://orangepi-docs.myxxr.top';
const siteBaseUrl = process.env.SITE_BASE_URL || '/';

const config: Config = {
  title: 'Orange Pi Docs',
  tagline: 'Orange Pi 开发板使用与开发指南',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  url: siteUrl,
  baseUrl: siteBaseUrl,

  organizationName: 'myxxr',
  projectName: 'orange-pi-docs',

  onBrokenLinks: 'throw',

  plugins: [searchIndexPlugin],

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
      title: 'Orange Pi Docs',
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
        {to: '/docs/community-guides', label: '社区折腾', position: 'left'},
        {
          // 自定义产品系列菜单（顶栏铺开），见 src/theme/NavbarItem/ComponentTypes.tsx
          // 数字系列内部按 Orange Pi 5 / 4 / 3 系列再分组，菜单自动展开为三栏
          type: 'custom-productMenu',
          series: '数字系列',
          position: 'right',
        } as any,
        {
          type: 'custom-productMenu',
          series: 'AI 系列',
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
          series: ['RISC-V 系列', 'R1 系列', '经典系列', 'IoT 与扩展'],
          position: 'right',
        } as any,
        {
          href: 'http://www.orangepi.cn/',
          label: '官方网站',
          position: 'right',
        },
        {
          href: 'https://github.com/myxxr/orange-pi-docs',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'custom-search',
          position: 'right',
        } as any,
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '相关链接',
          items: [
            {label: '香橙派官网', href: 'http://www.orangepi.cn/'},
            {label: '官方 Wiki', href: 'http://www.orangepi.cn/orangepiwiki/'},
            {label: '官方论坛', href: 'http://forum.orangepi.cn/'},
            {label: '官方 GitHub', href: 'https://github.com/orangepi-xunlong'},
            {label: '文档源码仓库', href: 'https://github.com/myxxr/orange-pi-docs'},
            {label: '官方手册 PDF 镜像', href: 'https://github.com/myxxr/OrangePi_Documentation'},
          ],
        },
        {
          title: '文档',
          items: [
            {label: '快速入门', to: '/docs/getting-started/unboxing'},
            {label: '硬件参考', to: '/docs/hardware/overview'},
            {label: '社区折腾', to: '/docs/community-guides'},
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
          ],
        },
      ],
      copyright: `<div class="footer-nonofficial"><strong>非官方声明：</strong>本站为社区/个人整理的非官方文档站，与香橙派官方（深圳市迅龙软件有限公司）无任何隶属、授权或官方背书关系。文中资料未经官方审核校对，仅供学习交流参考；硬件参数、供电电压与烧录步骤请务必以香橙派官方文档与实物丝印为准。</div><div>Copyright © ${new Date().getFullYear()} Orange Pi Docs</div>`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
