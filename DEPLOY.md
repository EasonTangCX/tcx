# 老旧小区改造绩效指标构建系统 — 部署手册

> 适用版本：Demo 前端版本 | 更新日期：2026-06-05

---

## 目录

1. [部署方式概览](#1-部署方式概览)
2. [方式一：Vercel 部署（推荐，免费）](#2-方式一vercel-部署)
3. [方式二：Docker + Nginx 部署](#3-方式二docker--nginx-部署)
4. [方式三：传统服务器部署（Node.js）](#4-方式三传统服务器部署)
5. [方式四：静态导出 + 任意静态服务器](#5-方式四静态导出--任意静态服务器)
6. [环境变量配置](#6-环境变量配置)
7. [常见问题](#7-常见问题)

---

## 1. 部署方式概览

| 方式 | 难度 | 费用 | 适用场景 |
|------|------|------|----------|
| Vercel | ⭐ 简单 | 免费 | 个人演示、小团队使用 |
| Docker + Nginx | ⭐⭐ 中等 | 服务器费用 | 内网部署、自有服务器 |
| 传统 Node.js | ⭐⭐ 中等 | 服务器费用 | 自有 Linux/Windows 服务器 |
| 静态导出 | ⭐ 简单 | 免费/低 | 任意静态托管（GitHub Pages 等） |

---

## 2. 方式一：Vercel 部署

**适用场景**：最快捷的部署方式，与 Next.js 同厂商，免费额度充足。

### 2.1 前提条件

- GitHub / GitLab / Bitbucket 账号
- 项目已推送到 Git 仓库

### 2.2 部署步骤

**Step 1：推送代码到 GitHub**

```bash
cd D:\develop\shuiwu\demo
git init
git add .
git commit -m "feat: demo version"
git remote add origin https://github.com/你的用户名/renovation-indicator-system.git
git push -u origin main
```

**Step 2：登录 Vercel**

访问 https://vercel.com ，使用 GitHub 账号登录。

**Step 3：导入项目**

1. 点击 **"New Project"**
2. 选择你的 Git 仓库
3. 框架会自动识别为 **Next.js**
4. 点击 **"Deploy"**

**Step 4：访问**

部署完成后 Vercel 会分配一个域名，如 `https://xxx.vercel.app`。

### 2.3 自定义域名（可选）

1. Vercel 控制台 → 项目 → **Settings** → **Domains**
2. 添加你的域名，按提示配置 DNS 解析

---

## 3. 方式二：Docker + Nginx 部署

**适用场景**：自有 Linux 服务器，需要稳定可控的部署环境。

### 3.1 服务器要求

| 配置 | 最低 | 推荐 |
|------|------|------|
| CPU | 1 核 | 2 核 |
| 内存 | 1 GB | 2 GB |
| 磁盘 | 20 GB | 40 GB |
| 系统 | Ubuntu 20.04+ / CentOS 8+ |
| 软件 | Docker 20.10+, Docker Compose 2.0+ |

### 3.2 创建 Dockerfile

在项目根目录 `D:\develop\shuiwu\demo\Dockerfile`：

```dockerfile
# 阶段1：构建
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 阶段2：运行
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
```

### 3.3 修改 next.config.ts 以支持 standalone 输出

```typescript
// demo/next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
};

export default nextConfig;
```

### 3.4 创建 docker-compose.yml

在 `D:\develop\shuiwu\demo\docker-compose.yml`：

```yaml
version: '3.8'

services:
  app:
    build: .
    container_name: renovation-demo
    restart: always
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    healthcheck:
      test: ["CMD", "wget", "--no-verbose", "--tries=1", "--spider", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

### 3.5 Nginx 反向代理（可选，推荐）

创建 `nginx.conf`：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 日志
    access_log /var/log/nginx/renovation-access.log;
    error_log  /var/log/nginx/renovation-error.log;

    # gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;

    # 安全头
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 3.6 部署命令

```bash
# 1. 上传项目到服务器
scp -r demo/ user@your-server:/opt/renovation-demo/

# 2. SSH 登录服务器
ssh user@your-server

# 3. 构建并启动
cd /opt/renovation-demo
docker compose up -d --build

# 4. 查看日志确认运行
docker compose logs -f

# 5. 验证
curl http://localhost:3000
```

---

## 4. 方式三：传统服务器部署

### 4.1 Linux 服务器部署

```bash
# 1. 安装 Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 2. 上传项目并安装依赖
scp -r demo/ user@your-server:/opt/renovation-demo/
ssh user@your-server
cd /opt/renovation-demo
npm ci --production

# 3. 构建
npm run build

# 4. 使用 PM2 启动（推荐）
npm install -g pm2
pm2 start npm --name "renovation-demo" -- start
pm2 save
pm2 startup  # 设置开机自启

# 5. 验证
curl http://localhost:3000
```

### 4.2 Windows 服务器部署

```powershell
# 1. 安装 Node.js (从 https://nodejs.org 下载 LTS 版本)

# 2. 复制项目到服务器
# 将 demo 文件夹复制到 C:\apps\renovation-demo

# 3. 安装依赖并构建
cd C:\apps\renovation-demo
npm ci --production
npm run build

# 4. 使用 PM2 启动
npm install -g pm2
pm2 start npm --name "renovation-demo" -- start
pm2 save
pm2 startup  # 按提示执行开机自启命令

# 5. 验证
# 浏览器打开 http://localhost:3000
```

---

## 5. 方式四：静态导出 + 任意静态服务器

**注意**：静态导出后，所有页面在构建时预渲染。Demo 的 Dashboard 路由依赖客户端状态（`useAuth`、`useRouter`），静态导出仍可正常工作，因为均为客户端组件。

### 5.1 修改 next.config.ts

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
```

### 5.2 构建并部署

```bash
# 构建（输出到 out/ 目录）
npm run build

# 部署到任意静态服务器，例如：
# 方式 A：使用 serve
npx serve out -p 3000

# 方式 B：部署到 Nginx
# 将 out/ 目录内容复制到 Nginx 的 html 目录
sudo cp -r out/* /usr/share/nginx/html/

# 方式 C：部署到 GitHub Pages
# 使用 gh-pages 工具自动部署
npx gh-pages -d out
```

> ⚠️ 静态导出模式下，页面刷新时非根路径（如 `/dashboard/policy`）可能返回 404，需要配置服务器将所有请求重写到 `index.html`。

### 5.3 Nginx 静态文件配置

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /usr/share/nginx/html;
    index index.html;

    # SPA 回退规则
    location / {
        try_files $uri $uri.html $uri/ /index.html;
    }
}
```

---

## 6. 环境变量配置

Demo 版本无需环境变量。后续接入真实后端时，创建 `.env.production`：

```bash
# .env.production
NEXT_PUBLIC_API_BASE_URL=https://api.your-domain.com/api/v1
NEXT_PUBLIC_APP_TITLE=老旧小区改造绩效指标构建系统
```

在代码中使用：

```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL || '/api/v1';
```

---

## 7. 常见问题

### Q1：部署后页面刷新出现 404？

**原因**：静态导出或 SPA 路由需要服务器配置回退规则。  
**解决**：参考 [5.3 节](#53-nginx-静态文件配置) 配置 `try_files`。

### Q2：如何配置 HTTPS？

**推荐方案**：使用 Nginx + Let's Encrypt 免费证书。

```bash
# 安装 certbot
sudo apt install certbot python3-certbot-nginx

# 自动配置
sudo certbot --nginx -d your-domain.com

# 自动续期（已内置）
sudo certbot renew --dry-run
```

### Q3：如何限制访问（加密码）？

**方案 A**：Nginx 基础认证：

```bash
sudo apt install apache2-utils
sudo htpasswd -c /etc/nginx/.htpasswd admin
```

然后在 Nginx 配置中添加：

```nginx
location / {
    auth_basic "Restricted Access";
    auth_basic_user_file /etc/nginx/.htpasswd;
    proxy_pass http://127.0.0.1:3000;
}
```

**方案 B**：Demo 自带登录页，直接使用即可。

### Q4：Docker 部署后无法访问？

```bash
# 检查容器状态
docker ps -a | grep renovation

# 检查日志
docker logs renovation-demo

# 检查端口
netstat -tlnp | grep 3000

# 检查防火墙
sudo ufw status
sudo ufw allow 3000
```

### Q5：内存占用过高？

Next.js 在生产模式下内存占用约 150-300MB。如果服务器内存紧张：

```bash
# PM2 限制内存
pm2 start npm --name "renovation-demo" --max-memory-restart 500M -- start
```

---

## 附录 A：完整部署检查清单

- [ ] 代码已推送至 Git 仓库（Vercel 方式）
- [ ] 服务器防火墙已开放对应端口（80/443/3000）
- [ ] 域名 DNS 已解析到服务器 IP
- [ ] HTTPS 证书已配置（生产环境）
- [ ] PM2 或 Docker restart 策略已配置（开机自启）
- [ ] 日志轮转已配置（避免磁盘占满）
- [ ] 健康检查接口可访问（`curl http://localhost:3000`）

---

## 附录 B：推荐部署架构（生产环境）

```
                         ┌──────────────┐
                         │   Cloudflare  │  (DNS + CDN + DDoS防护)
                         └──────┬───────┘
                                │
                         ┌──────▼───────┐
                         │    Nginx      │  (反向代理 + HTTPS + gzip)
                         └──────┬───────┘
                                │
              ┌─────────────────┼─────────────────┐
              │                 │                  │
     ┌────────▼────────┐ ┌─────▼──────┐  ┌───────▼──────┐
     │  Next.js (3000)  │ │  API Server │  │    MySQL     │
     │  前端 Demo       │ │  (后续开发)  │  │  (后续开发)   │
     └─────────────────┘ └────────────┘  └──────────────┘
```
