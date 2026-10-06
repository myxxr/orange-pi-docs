# 香橙派文档站

基于 [Docusaurus 3](https://docusaurus.io/) 的香橙派(Orange Pi)开发板文档站。

## 文档内容编写

**本文档内容由 AI Agent 协作编写。开始前请先读这两份文件:**

| 文件 | 内容 |
| --- | --- |
| [`AGENTS.md`](./AGENTS.md) | 项目规范:目录结构、slug 规则、章节规划、构建命令 |
| [`DOCS-GUIDE.md`](./DOCS-GUIDE.md) | 写作手册:格式模板、组件用法、好坏示例、文档骨架 |

简单说:**AGENTS.md 讲「这个项目是什么、怎么构建」,DOCS-GUIDE.md 讲「一篇文档该怎么写」。**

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