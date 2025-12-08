# ========== STAGE 1: Build ==========
FROM node:22.16.0-alpine AS builder

# Cài đặt pnpm toàn cục
RUN npm install -g pnpm

# Thiết lập thư mục làm việc
WORKDIR /app

# Copy package.json và lock file (để tận dụng cache)
COPY package.json pnpm-lock.yaml* ./

# Install tất cả dependencies (cả dev và production)
RUN pnpm install --frozen-lockfile

# Copy toàn bộ source code
COPY . .

# Build ứng dụng
RUN pnpm run build

# ========== STAGE 2: Run ==========
FROM node:22.16.0-alpine AS runner

# Thiết lập thư mục làm việc
WORKDIR /app

# Tạo user không phải root để tăng bảo mật
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 remix

# Sao chép file build từ stage builder
COPY --from=builder /app/build ./build
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=builder /app/node_modules ./node_modules

# Sao chép các file cần thiết khác (nếu có)
# Ví dụ: nếu bạn có các file cấu hình hoặc tệp tĩnh
# COPY --from=builder /app/public ./public

# Cài đặt các dependency runtime (nếu cần)
RUN npm install -g pnpm

# Thay đổi quyền sở hữu cho thư mục app
USER remix

# Expose port 5173
EXPOSE 5173

# Command để chạy ứng dụng
CMD ["pnpm", "start"]