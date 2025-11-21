
using Microsoft.Extensions.Options;

public class ImageService : IImageService
{
    private readonly StorageSettings _storageSettings;

    public ImageService(IOptions<StorageSettings> storageSettings)
    {
        _storageSettings = storageSettings.Value;
    }

    public Task DeleteImageAsync(string imageUrl)
    {
        if (string.IsNullOrEmpty(imageUrl))
        {
            throw new ArgumentException("Đường dẫn ảnh không hợp lệ");
        }

        // Lấy đường dẫn đầy đủ từ đường dẫn tương đối
        var fullPath = Path.Combine(Directory.GetCurrentDirectory(), imageUrl.TrimStart('/'));

        // Kiểm tra file tồn tại thì xóa
        if (File.Exists(fullPath))
        {
            File.Delete(fullPath);
        }

        return Task.CompletedTask;
    }

    public async Task<string> UploadImageAsync(IFormFile file)
    {
        if (file == null || file.Length == 0)
        {
            throw new ArgumentException("File không hợp lệ");
        }

        // Tạo thư mục nếu chưa tồn tại
        var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), _storageSettings.ImagePath);
        if (!Directory.Exists(uploadPath))
        {
            Directory.CreateDirectory(uploadPath);
        }

        // Tạo tên file duy nhất
        var uniqueFileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
        var filePath = Path.Combine(uploadPath, uniqueFileName);

        // Lưu file
        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        return $"/{_storageSettings.ImagePath}/{uniqueFileName}";
    }
}