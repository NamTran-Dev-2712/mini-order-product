# sử dụng dotnet version 8
FROM mcr.microsoft.com/dotnet/sdk:8.0

# Thiết lập thư mục làm việc
WORKDIR /app

# Copy file project
COPY *.csproj ./

# Restore các dependencies
RUN dotnet restore

# Copy toàn bộ source code
COPY . .

# Build ứng dụng
RUN dotnet publish -c Release -o /app

# Thiết lập môi trường là Production
ENV ASPNETCORE_ENVIRONMENT=Production
ENV ASPNETCORE_URLS=http://+:5000
ENV ASPNETCORE_HTTPS_PORT=

# Expose port
EXPOSE 5000

# Chạy ứng dụng
ENTRYPOINT ["dotnet", "backend.dll", "--urls", "http://0.0.0.0:5000"]