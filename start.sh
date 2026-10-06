#!/usr/bin/env bash
# 香橙派文档站 - 快速启动脚本
#
# 用法:
#   ./start.sh          启动开发服务器(支持热更新,监听 0.0.0.0)
#   ./start.sh 8080     指定端口启动
#
# 可用环境变量:
#   PORT=8080 ./start.sh

set -euo pipefail

cd "$(dirname "$0")"

PORT="${1:-${PORT:-8097}}"
HOST="${HOST:-0.0.0.0}"

# 检查 node
if ! command -v node >/dev/null 2>&1; then
  echo "错误: 未找到 node,请先安装 Node.js 20+" >&2
  exit 1
fi

# 检查依赖
if [ ! -d node_modules ]; then
  echo "首次运行,正在安装依赖(使用 CN 镜像)..."
  npm config set registry https://registry.npmmirror.com >/dev/null 2>&1 || true
  npm install
fi

# 端口占用检查
if command -v ss >/dev/null 2>&1 && ss -ltn 2>/dev/null | grep -q ":${PORT} "; then
  echo "错误: 端口 ${PORT} 已被占用,请换一个端口" >&2
  echo "提示: ./start.sh 8080" >&2
  exit 1
fi

# 获取本机 IP 用于提示
LAN_IP="$(hostname -I 2>/dev/null | awk '{print $1}' || echo '')"

echo "========================================"
echo " 香橙派文档站 - 开发服务器启动中"
echo " 本机访问:   http://localhost:${PORT}"
if [ -n "${LAN_IP}" ]; then
  echo " 局域网访问: http://${LAN_IP}:${PORT}"
fi
echo " 按 Ctrl+C 停止"
echo "========================================"
echo

exec npm run start -- --host "${HOST}" --port "${PORT}" --no-open