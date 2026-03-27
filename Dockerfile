# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
# `npm ci` can fail on Linux when the lockfile encodes macOS optional `fsevents` trees; `npm install` reconciles.
RUN npm install --no-audit --no-fund
COPY . .
# prebuild runs content sync, catalog JSON, and Flexsearch index (public/_data).
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine
ENV PORT=80
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=builder /app/out /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
