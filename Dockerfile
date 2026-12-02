# Multi-stage Dockerfile for the PhysiX frontend (local / self-hosted
# production). The public deployment is the Cloudflare Worker in wrangler.jsonc;
# this image reproduces the same build and caching policy for
# `docker compose -f docker-compose.prod.yml`.

# Stage 1: build the client application
FROM node:22-alpine AS builder

WORKDIR /app

# Public build variable only (compiled into the bundle): the backend URL.
# Leave empty for offline built-in guidance. Never pass a secret here.
ARG VITE_PHYSIX_API_URL=
ENV VITE_PHYSIX_API_URL=$VITE_PHYSIX_API_URL

# Install dependencies strictly from package-lock.json
COPY physix-platform/package*.json ./
RUN npm ci

# Copy sources and build (tsc -b && vite build)
COPY physix-platform/ ./
RUN npm run build

# Stage 2: serve the static bundle with NGINX
FROM nginx:alpine AS runner

COPY --from=builder /app/dist /usr/share/nginx/html

# SAD 5.4 caching policy: immutable content-hashed assets, revalidated entry
# point. The app uses hash routing, so unknown paths fall back to index.html.
# NGINX drops server-level add_header lines in a location that sets its own,
# so the security headers live in a snippet included by every location.
RUN mkdir -p /etc/nginx/snippets \
    && printf '%s\n' \
    'add_header X-Content-Type-Options nosniff always;' \
    'add_header Referrer-Policy strict-origin-when-cross-origin always;' \
    'add_header X-Frame-Options SAMEORIGIN always;' \
    'add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;' \
    > /etc/nginx/snippets/physix-headers.conf \
    && printf '%s\n' \
    'server {' \
    '    listen 80;' \
    '    server_name _;' \
    '    root /usr/share/nginx/html;' \
    '    index index.html;' \
    '    gzip on;' \
    '    gzip_types text/css application/javascript application/json image/svg+xml;' \
    '    location /assets/ {' \
    '        include /etc/nginx/snippets/physix-headers.conf;' \
    '        add_header Cache-Control "public, max-age=31536000, immutable" always;' \
    '        try_files $uri =404;' \
    '    }' \
    '    location / {' \
    '        include /etc/nginx/snippets/physix-headers.conf;' \
    '        add_header Cache-Control "no-cache" always;' \
    '        try_files $uri $uri/ /index.html;' \
    '    }' \
    '}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
