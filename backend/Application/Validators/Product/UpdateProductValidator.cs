using FluentValidation;

public class UpdateProductValidator : AbstractValidator<UpdateProductRequest>
{
    private readonly IUnitOfWork _uow;

    public UpdateProductValidator(IUnitOfWork uow)
    {
        _uow = uow;

        RuleFor(x => x.Id)
            .NotEmpty().WithMessage("Id is required")
            .GreaterThan(0).WithMessage("Id must be greater than 0");

        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required")
            .MustAsync(async (name, cancellation) =>
            {
                var product = await _uow.Products.GetByNameAsync(name.Trim());
                return product == null;
            }).WithMessage("Product already exists");

        RuleFor(x => x.Slug)
            .MustAsync(async (slug, cancellation) =>
            {
                if (string.IsNullOrWhiteSpace(slug)) return true;
                var product = await _uow.Products.GetBySlugAsync(slug.Trim());
                return product == null;
            }).WithMessage("Slug already exists");

        RuleFor(x => x.Description)
            .MaximumLength(500)
            .When(x => !string.IsNullOrWhiteSpace(x.Description));

        RuleFor(x => x.Price)
            .NotEmpty().WithMessage("Price is required")
            .GreaterThan(0).WithMessage("Price must be greater than 0");

        RuleFor(x => x.Image)
            .NotEmpty().WithMessage("Image is required");

        RuleFor(x => x.StockQuantity)
            .NotEmpty().WithMessage("Stock quantity is required")
            .GreaterThan(0).WithMessage("Stock quantity must be greater than 0");

        RuleFor(x => x.IsActive)
            .NotEmpty().WithMessage("Active status is required");

        RuleFor(x => x.CategoryId)
            .NotEmpty().WithMessage("Category is required")
            .GreaterThan(0).WithMessage("Category must be greater than 0")
            .MustAsync(async (categoryId, cancellation) =>
            {
                var category = await _uow.Categories.GetByIdAsync(categoryId);
                return category != null;
            })
            .WithMessage("Category does not exist")
            .MustAsync(async (categoryId, cancellation) =>
            {
                return !await _uow.Categories.IsChildCategoryAsync(categoryId);
            })
            .WithMessage("Category is a child category");

        RuleFor(x => x.IsUpdateImage)
            .NotEmpty().WithMessage("Is update image is required");
    }
}
