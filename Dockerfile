## Production multi-stage Dockerfile for serving the Vite build with nginx
FROM node:18-alpine AS builder
WORKDIR /app

# install deps (including dev deps needed for build)
COPY package.json package-lock.json* ./
# Use npm ci when a lockfile exists for reproducible installs; otherwise fall back to npm install
RUN sh -c "if [ -f package-lock.json ]; then npm ci --silent; else npm install --silent; fi"

# copy source and build
COPY . .
RUN npm run build

### ---- nginx stage ----
FROM nginx:stable-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
