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

然后访问 http://localhost:3100/（或使用 start.bat 默认 8097 端口：http://localhost:8097/）

> 注意:3000 端口已被本机其他应用占用,请使用其他端口。

文档修改后会自动热更新,无需重启。

## 构建

```bash
npm run build
```

静态文件输出到 `build/` 目录,可用任意静态服务器托管。

## 部署

### 自有服务器(主站)

- 地址:https://orangepi-docs.myxxr.top/(根路径,默认构建即用此配置)
- 构建:`npm run build`,把 `build/` 上传到服务器 `/var/www/orange-pi-docs/`
- Nginx 配置见 [`deploy/nginx.conf`](./deploy/nginx.conf)
- HTTPS:服务器上执行 `certbot --nginx -d orangepi-docs.myxxr.top`

### GitHub Pages(备用)

- 仓库:https://github.com/myxxr/orange-pi-docs
- 地址:https://myxxr.github.io/orange-pi-docs/
- 工作流:`.github/workflows/deploy.yml`,构建时通过 `SITE_URL` / `SITE_BASE_URL` 环境变量把 baseUrl 设为 `/orange-pi-docs/`
- 仓库 Pages 设置中 Source 需为 **GitHub Actions**

相关配置(`docusaurus.config.ts`):默认 `url: 'https://orangepi-docs.myxxr.top'`、`baseUrl: '/'`,可用环境变量 `SITE_URL` / `SITE_BASE_URL` 覆盖。

## 官方资料

http://www.orangepi.cn