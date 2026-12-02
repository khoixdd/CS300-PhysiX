# Custom PhysiX backend — no build step, no third-party dependencies.
FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app
COPY package.json ./
COPY src/ ./src/

# Run as the unprivileged `node` user; only the data directory is writable.
RUN mkdir -p /app/data && chown node:node /app/data
USER node

# Defaults for local Docker; hosting platforms override PORT (Render: 10000).
ENV PORT=8787
ENV PHYSIX_DATA_DIR=/app/data
EXPOSE 8787

CMD ["node", "src/index.js"]
