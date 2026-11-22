# Multi-stage Dockerfile for PhysiX Platform
# Stage 1: Build the client application
FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY physix-platform/package*.json ./

# Install dependencies strictly using package-lock.json
RUN npm ci

# Copy source code and configuration files
COPY physix-platform/ ./

# Build production bundle (tsc -b && vite build)
RUN npm run build

# Stage 2: Serve via NGINX alpine
FROM nginx:alpine AS runner

# Copy built static assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Custom NGINX configuration for Single Page Application routing (HTML5 history / hash router)
RUN echo 'server {' \
    '    listen 80;' \
    '    server_name localhost;' \
    '    location / {' \
    '        root /usr/share/nginx/html;' \
    '        index index.html index.htm;' \
    '        try_files $uri $uri/ /index.html;' \
    '    }' \
    '    error_page 500 502 503 504 /50x.html;' \
    '    location = /50x.html {' \
    '        root /usr/share/nginx/html;' \
    '    }' \
    '}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
