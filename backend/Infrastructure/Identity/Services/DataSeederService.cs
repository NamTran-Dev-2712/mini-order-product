public class DataSeederService : IDataSeeder
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IPasswordHasherService _passwordHasherService;
    private readonly IConfiguration _configuration;

    public DataSeederService(IUnitOfWork unitOfWork, IPasswordHasherService passwordHasherService, IConfiguration configuration)
    {
        _unitOfWork = unitOfWork;
        _passwordHasherService = passwordHasherService;
        _configuration = configuration;
    }

    public async Task SeedAdminUserAsync()
    {
        var adminUsername = _configuration.GetSection("Admin")["User"];
        var adminEmail = _configuration.GetSection("Admin")["Email"];
        var adminPassword = _configuration.GetSection("Admin")["Password"];
        var adminFullName = _configuration.GetSection("Admin")["FullName"];

        if (string.IsNullOrEmpty(adminUsername) ||
            string.IsNullOrEmpty(adminEmail) ||
            string.IsNullOrEmpty(adminPassword) ||
            string.IsNullOrEmpty(adminFullName))
        {
            throw new Exception("Admin user configuration is missing or incomplete.");
        }

        // logging purpose only
        // Console.WriteLine($"Seeding admin user: {adminUsername}, {adminEmail}");
        // Console.WriteLine($"Seeding admin user: {adminFullName}, {adminPassword}");

        var existingAdmin = await _unitOfWork.Users.GetUserByUsernameAsync(adminUsername);
        if (existingAdmin == null)
        {
            var adminUser = new User
            {
                Username = adminUsername,
                Email = adminEmail,
                Password = adminPassword,
                FullName = adminFullName,
                Role = Role.ADMIN,
            };
            _unitOfWork.Users.CreateUser(adminUser);
            await _unitOfWork.SaveChangesAsync();
        }
    }
}