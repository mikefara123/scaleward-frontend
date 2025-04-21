FROM node:22.14.0-alpine3.21 AS base
RUN corepack enable && corepack prepare pnpm@latest --activate

FROM base AS deps

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules

COPY app ./app
COPY public ./public
COPY components.json ./components.json
COPY middleware.ts ./middleware.ts
COPY next.config.ts ./next.config.ts
COPY package.json ./package.json
COPY playwright.config.ts ./playwright.config.ts
COPY pnpm-lock.yaml ./pnpm-lock.yaml
COPY postcss.config.mjs ./postcss.config.mjs
COPY tsconfig.json ./tsconfig.json
COPY .env ./.env

ENV NEXT_TELEMETRY_DISABLED=1

RUN pnpm run build:ci

FROM base AS build-prod
RUN apk update && apk add --no-cache curl

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN mkdir -p /app/.next

COPY public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

COPY scripts/entrypoint.sh /app/entrypoint.sh
COPY scripts/health.sh /app/health.sh
RUN chmod -R +x /app/*.sh
RUN sed -i 's/\r$//g' /app/*.sh

EXPOSE 3000
ENV PORT=3000

ENTRYPOINT ["/app/entrypoint.sh"]
HEALTHCHECK --start-period=5s --interval=5s --timeout=3s --retries=3 CMD ["/app/health.sh"]
