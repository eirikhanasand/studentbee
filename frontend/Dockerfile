# Builder
FROM oven/bun:1.4.5-alpine AS builder
WORKDIR /app

RUN apk add --no-cache python3 make g++

COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile

ARG NEXT_PUBLIC_BROWSER_API_URL
ENV NEXT_PUBLIC_BROWSER_API_URL=${NEXT_PUBLIC_BROWSER_API_URL}

COPY . .

RUN bun run lint
RUN bun run build

# Runtime
FROM oven/bun:1.4.5-alpine
WORKDIR /app

RUN apk upgrade --no-cache && addgroup -S -g 102 app && adduser -S -u 101 -G app app \
    && apk add --no-cache varnish

COPY --from=builder --chown=app:app /app/.next/standalone ./
COPY --from=builder --chown=app:app /app/.next/static ./.next/static
COPY --from=builder --chown=app:app /app/public ./public

COPY default.vcl /etc/varnish/default.vcl
COPY entrypoint.sh ./entrypoint.sh

RUN chown app:app /etc/varnish \
    && chown app:app /var/lib/varnish \
    && chmod +x ./entrypoint.sh

USER app

EXPOSE 3000

CMD ["/bin/sh", "/app/entrypoint.sh"]
