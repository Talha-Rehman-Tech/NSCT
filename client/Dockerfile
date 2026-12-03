# Multi-stage production Dockerfile for Next.js 14 Client
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG DOCKER_BUILD=true
ARG NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
# ARG NEXT_PUBLIC_SUPABASE_ANON_KE
ARG NEXT_PUBLIC_SERVER_URL=http://localhost:5000
ARG INTERNAL_SERVER_URL=http://nsct_server:5000

ENV DOCKER_BUILD=$DOCKER_BUILD
ENV NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL
ENV NEXT_PUBLIC_SUPABASE_ANON_KEY=$NEXT_PUBLIC_SUPABASE_ANON_KEY
ENV NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL
ENV INTERNAL_SERVER_URL=$INTERNAL_SERVER_URL
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080
ENV HOSTNAME=0.0.0.0
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 8080

CMD ["node", "server.js"]
