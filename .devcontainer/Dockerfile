FROM mcr.microsoft.com/devcontainers/javascript-node:1-20-bookworm

USER root

RUN apt-get update \
  && apt-get install -y --no-install-recommends sqlite3 git-lfs \
  && rm -rf /var/lib/apt/lists/* \
  && git lfs install --system \
  && corepack enable \
  && corepack prepare pnpm@9.12.2 --activate

USER node
