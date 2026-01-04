---
description: 启动开发服务器 (HTTP Server)
// turbo-all
---

1. 检查端口 8000 是否占用
2. lsof -i :8000 || echo "Port 8000 is free"

3. 启动 Python HTTP 服务器
4. python3 -m http.server 8000
