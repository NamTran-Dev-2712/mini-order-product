# sử dụng dotnet version 8
FROM mcr.microsoft.com/dotnet/sdk:8.0

# Thiết lập thư mục làm việc
WORKDIR /app

# Copy file project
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

# Copy entrypoint script
COPY entrypoint.sh .
RUN chmod +x entrypoint.sh

# Expose port
EXPOSE 5000

# Chạy ứng dụng
ENTRYPOINT ["./entrypoint.sh"]
