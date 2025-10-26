using FluentValidation;

public class GetCategoryRequestValidator : AbstractValidator<GetCategoryRequest>
{
    public GetCategoryRequestValidator()
    {
        RuleFor(x => x.page)
            .GreaterThan(0)
            .When(x => x.page.HasValue)
            .WithMessage("Page must be greater than 0");

        RuleFor(x => x.limit)
            .GreaterThan(0)
            .LessThanOrEqualTo(100)
            .When(x => x.limit.HasValue)
            .WithMessage("Limit must be between 1 and 100");

        RuleFor(x => x.search)
            .MaximumLength(100)
            .WithMessage("Search term must be at most 100 characters long");

        RuleFor(x => x.isParent)
        .Must(x => x == null || x == true || x == false)
        .WithMessage("isParent must be a boolean value");

        RuleFor(x => x.isActive)
        .Must(x => x == null || x == true || x == false)
        .WithMessage("isActive must be a boolean value");

        RuleFor(x => x.parentId)
        .Must(x => x == null || x > 0)
        .WithMessage("parentId must be a positive integer");
    }
}
