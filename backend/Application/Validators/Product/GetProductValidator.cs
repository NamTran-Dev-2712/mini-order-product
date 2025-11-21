using FluentValidation;

public class GetProductValidator : AbstractValidator<GetProductRequest>
{
    public GetProductValidator()
    {
        // Validate page
        RuleFor(x => x.page)
            .GreaterThan(0)
            .When(x => x.page.HasValue)
            .WithMessage("Page must be greater than 0");

        // Validate limit
        RuleFor(x => x.limit)
            .InclusiveBetween(1, 100)
            .When(x => x.limit.HasValue)
            .WithMessage("Limit must be between 1 and 100");

        // Validate minPrice
        RuleFor(x => x.minPrice)
            .GreaterThanOrEqualTo(0)
            .When(x => x.minPrice.HasValue)
            .WithMessage("Min price must be greater than or equal to 0");

        // Validate maxPrice
        RuleFor(x => x.maxPrice)
            .GreaterThanOrEqualTo(0)
            .When(x => x.maxPrice.HasValue)
            .WithMessage("Max price must be greater than or equal to 0");

        // Validate price range
        RuleFor(x => x)
            .Must(request => !request.minPrice.HasValue || !request.maxPrice.HasValue ||
                            request.minPrice.Value <= request.maxPrice.Value)
            .WithMessage("Min price must be less than or equal to max price")
            .When(x => x.minPrice.HasValue && x.maxPrice.HasValue);

        // Validate categoryId
        RuleFor(x => x.categoryId)
            .GreaterThan(0)
            .When(x => x.categoryId.HasValue)
            .WithMessage("Category ID must be greater than 0");

        // Validate status
        RuleFor(x => x.status)
            .IsInEnum()
            .When(x => x.status.HasValue)
            .WithMessage("Status must be a valid ProductStatus value");

        // Validate search string
        RuleFor(x => x.search)
            .MaximumLength(100)
            .When(x => !string.IsNullOrWhiteSpace(x.search))
            .WithMessage("Search term must be at most 100 characters long");

        // Validate isActive
        RuleFor(x => x.isActive)
            .Must(x => x == null || x == true || x == false)
            .WithMessage("isActive must be a boolean value");
    }
}