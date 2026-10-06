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
  url: 'https://your-docusaurus-site.example.com',
  baseUrl: '/',

  organizationName: 'your-org',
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
            'https://github.com/your-org/orange-pi-docs/tree/main/',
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
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '香橙派文档',
      logo: {
        alt: '香橙派 Logo',
        src: 'img/logo.svg',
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
          title: '文档',
          items: [
            {label: '快速入门', to: '/docs/getting-started/unboxing'},
            {label: '硬件参考', to: '/docs/hardware/overview'},
            {label: '外设与扩展', to: '/docs/peripherals/gpio'},
            {label: '系统开发', to: '/docs/development/setup'},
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
