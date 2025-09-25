using FluentValidation;

public class RegisterValidator : AbstractValidator<RegisterRequest>
{
    private readonly IUnitOfWork _uow;

    public RegisterValidator(IUnitOfWork uow)
    {
        _uow = uow;

        // Username
        RuleFor(x => x.Username)
            .NotEmpty().WithMessage("Username is required")
            .Matches(@"^[a-zA-Z][a-zA-Z0-9._]{2,19}$")
            .WithMessage("Username must start with a letter, 3-20 chars, letters/numbers/._ allowed")
            .MustAsync(async (username, cancellation) =>
            {
                var user = await _uow.Users.GetUserByUsernameAsync(username);
                return user == null;
            })
            .WithMessage("Username already exists");

        // Full Name
        RuleFor(x => x.FullName)
            .NotEmpty().WithMessage("Full name is required")
            .Matches(@"^[\p{L}\s]+$")
            .WithMessage("Full name can only contain letters and spaces");

        // Email
        RuleFor(x => x.Email)
            .NotEmpty().WithMessage("Email is required")
            .EmailAddress().WithMessage("Invalid email format")
            .MustAsync(async (email, cancellation) =>
            {
                var user = await _uow.Users.GetUserByEmailAsync(email);
                return user == null;
            })
            .WithMessage("Email already exists");

        // Password
        RuleFor(x => x.Password)
            .NotEmpty().WithMessage("Password is required")
            .Matches(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$")
            .WithMessage("Password must be at least 8 chars, include uppercase, lowercase, number and special char");
    }
}
