# ========== STAGE 1: Build ==========
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

# Thiết lập thư mục làm việc
WORKDIR /app

# Copy file project (để tận dụng Docker cache)
COPY *.csproj ./

# Restore các dependencies
RUN dotnet restore

# CÀI ĐẶT dotnet-ef tool
RUN dotnet tool install --global dotnet-ef --version 8.0.0

# Thêm dotnet tools vào PATH
ENV PATH="$PATH:/root/.dotnet/tools"

# Copy toàn bộ source code
COPY . .

# Build ứng dụng
RUN dotnet publish -c Release -o /app

# ========== STAGE 2: Runtime ==========
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime

# Tạo group và user không phải root
RUN addgroup --system --gid 1001 appgroup && \
    adduser --system --uid 1001 --ingroup appgroup appuser

# Thiết lập thư mục làm việc
WORKDIR /app

# Sao chép file đã build từ stage build
COPY --from=build /app .

# TẠO THƯ MỤC UPLOADS VÀ CẤP QUYỀN (THÊM DÒNG NÀY)
RUN mkdir -p Uploads && chown -R appuser:appgroup Uploads && chmod 755 Uploads

# Sao chép entrypoint script
COPY entrypoint.sh .
RUN chmod +x entrypoint.sh

# Thay đổi ownership của các file cho user appuser
RUN chown -R appuser:appgroup /app

# Chuyển sang user không phải root
USER appuser

# Expose port
EXPOSE 5000

# Chạy entrypoint script
ENTRYPOINT ["dotnet", "backend.dll", "--urls", "http://0.0.0.0:5000"]
