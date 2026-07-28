# ===== Stage 1: 构建前端 =====
FROM node:22-alpine AS build
WORKDIR /app

# 先拷依赖清单，利用层缓存
COPY package.json package-lock.json* ./
RUN npm ci

# 拷源码并构建
COPY . .
RUN npm run build

# ===== Stage 2: nginx 提供静态服务 =====
FROM nginx:alpine

# 替换默认配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 拷贝构建产物
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
