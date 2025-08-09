# Base stage for dependencies
FROM node:20-alpine
RUN apk add --no-cache libc6-compat curl
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm@9.12.3

# Copy workspace files
COPY pnpm-lock.yaml ./
COPY pnpm-workspace.yaml ./
COPY package.json ./
COPY apps/backend/package.json ./apps/backend/package.json
COPY packages ./packages

# Install dependencies first
RUN pnpm install --frozen-lockfile

# Build the packages in the monorepo
RUN pnpm --filter "@repo/*" build

# Reinstall to link the built packages
RUN pnpm install --frozen-lockfile

# Copy the rest of the application
COPY . .

# Build the application
ENV NODE_ENV=production
RUN pnpm --filter backend nest:build

# Add non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nestjs
RUN chown -R nestjs:nodejs /app
USER nestjs

EXPOSE 3000

# Start the application
CMD ["pnpm", "--filter", "backend", "start:prod"] 