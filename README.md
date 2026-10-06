# 香橙派文档站

基于 [Docusaurus 3](https://docusaurus.io/) 的香橙派(Orange Pi)开发板文档站。

## 文档内容编写

**本文档内容由 AI Agent 协作编写。请先阅读 [`AGENTS.md`](./AGENTS.md),那里包含完整的写作规范。**

`AGENTS.md` 说明了:

- 目录结构与文件命名规则
- frontmatter 字段格式与 ASCII slug 规则(重要)
- 站内链接写法
- 命令、代码块、提示框的写作规范
- 各章节的内容要点
- 构建验证方式与常见错误速查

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

然后访问 http://localhost:3100

> 注意:3000 端口已被本机其他应用占用,请使用其他端口。

文档修改后会自动热更新,无需重启。

## 构建

```bash
npm run build
```

静态文件输出到 `build/` 目录,可用任意静态服务器托管。

## 部署

部署前请先修改 `docusaurus.config.ts` 中的站点配置:

- `url` - 站点正式地址
- `organizationName` / `projectName` - 仓库信息
- `editUrl` - 「编辑此页」链接地址

## 官方资料

http://www.orangepi.cn