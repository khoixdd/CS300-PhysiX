# Custom PhysiX backend — no build step, no third-party dependencies.
FROM node:22-alpine

WORKDIR /app
COPY package.json ./
COPY src/ ./src/

ENV PORT=8787
ENV PHYSIX_DATA_DIR=/app/data
EXPOSE 8787

CMD ["node", "src/index.js"]
