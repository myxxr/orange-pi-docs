# 香橙派文档站

基于 [Docusaurus 3](https://docusaurus.io/) 的香橙派(Orange Pi)开发板文档站。

## 文档内容编写

**本文档内容由 AI Agent 协作编写。开始前请先读这两份文件:**

| 文件 | 内容 |
| --- | --- |
| [`AGENTS.md`](./AGENTS.md) | 项目规范:目录结构、slug 对照表、章节规划、构建命令 |
| [`DOCS-GUIDE.md`](./DOCS-GUIDE.md) | 写作注意事项:红线、格式要求、交付自查 |

## 环境准备

```bash
npm install
```

国内网络建议先切换镜像源:

```bash
npm config set registry https://registry.npmmirror.com
```

## 本地开发

```bash
./start.sh 3100
```

然后访问 http://localhost:3100/orange-pi-docs/

> 注意:3000 端口已被本机其他应用占用,请使用其他端口。

文档修改后会自动热更新,无需重启。

## 构建

```bash
npm run build
```

静态文件输出到 `build/` 目录,可用任意静态服务器托管。

## 部署

本站通过 GitHub Actions 自动部署到 GitHub Pages:

- 仓库:https://github.com/myxxr/orange-pi-docs
- 站点:https://myxxr.github.io/orange-pi-docs/
- 工作流:`.github/workflows/deploy.yml`(push 到 main 或手动触发)
- 仓库 Pages 设置中 Source 需为 **GitHub Actions**

相关配置(`docusaurus.config.ts`):`url`、`baseUrl: '/orange-pi-docs/'`、`organizationName`、`projectName`、`editUrl`。

> 若使用自定义域名,请同步修改 `url` 与 `baseUrl`。

## 官方资料

http://www.orangepi.cn