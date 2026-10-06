#!/usr/bin/env node
/**
 * 一条命令同时启动 Docusaurus 站点与 Decap CMS 本地代理。
 * 不依赖 concurrently,用 Node 原生能力实现。
 */
import {spawn} from 'node:child_process';
import process from 'node:process';

const SITE_PORT = process.env.SITE_PORT || '3000';
const CMS_PORT = process.env.CMS_PORT || '8081';

const procs = [];

function run(name, color, cmd, args) {
  const child = spawn(cmd, args, {
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {...process.env, FORCE_COLOR: '1'},
    shell: false,
  });

  const tag = `\x1b[${color}m[${name}]\x1b[0m`;
  const pipe = (stream) => {
    let buf = '';
    stream.on('data', (chunk) => {
      buf += chunk.toString();
      const lines = buf.split('\n');
      buf = lines.pop() ?? '';
      for (const line of lines) console.log(`${tag} ${line}`);
    });
  };
  pipe(child.stdout);
  pipe(child.stderr);

  child.on('exit', (code) => {
    console.log(`${tag} 进程退出 (code=${code}),正在停止其余进程...`);
    shutdown();
  });

  procs.push(child);
  return child;
}

function shutdown() {
  for (const p of procs) {
    if (!p.killed) p.kill('SIGTERM');
  }
  setTimeout(() => process.exit(0), 300);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

console.log('========================================');
console.log(' 香橙派文档站 + CMS 后台');
console.log(` 站点:   http://localhost:${SITE_PORT}`);
console.log(` 后台:   http://localhost:${SITE_PORT}/admin/`);
console.log(` CMS代理: http://localhost:${CMS_PORT}`);
console.log('========================================\n');

run('site', '36', 'npx', ['docusaurus', 'start', '--host', '0.0.0.0', '--port', SITE_PORT, '--no-open']);
run('cms', '32', 'npx', ['decap-server', '--port', CMS_PORT]);