using FluentValidation;

public class UpdateQuantityValidator : AbstractValidator<UpdateQuantityRequest>
{
    public UpdateQuantityValidator()
    {
        RuleFor(x => x.Quantity)
            .NotEmpty().WithMessage("Quantity is required")
            .GreaterThan(0).WithMessage("Quantity must be greater than 0");
    }
}
