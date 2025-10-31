# ========== SINGLE STAGE BUILD ==========
# Sử dụng Node.js phiên bản 22.16.0 với Alpine Linux (nhẹ)
FROM node:22.16.0-alpine

# Cài đặt pnpm toàn cục
RUN npm install -g pnpm

# Thiết lập thư mục làm việc
WORKDIR /app

# Copy package.json và lock file
COPY package.json pnpm-lock.yaml* ./

# Install tất cả dependencies (cả dev và production)
RUN pnpm install --frozen-lockfile

# Copy toàn bộ source code
COPY . .

# Build ứng dụng
RUN pnpm run build

# Expose port 5173 (port mà Remix dev server thường dùng)
EXPOSE 5173

# Command để chạy ứng dụng
CMD ["pnpm", "start"]