using FluentValidation;

public class UpdateCategoryValidator : AbstractValidator<UpdateCategoryRequest>
{
    private readonly IUnitOfWork _uow;

    public UpdateCategoryValidator(IUnitOfWork uow)
    {
        _uow = uow;

        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required")
            .MustAsync(async (request, name, cancellation) =>
            {
                var existingCategory = await _uow.Categories.GetByNameAsync(name.Trim());
                return existingCategory == null || existingCategory.Id == request.Id;
            })
            .WithMessage("Category name already exists");

        RuleFor(x => x.Slug)
            .MustAsync(async (request, slug, cancellation) =>
            {
                if (string.IsNullOrWhiteSpace(slug)) return true;
                var category = await _uow.Categories.GetBySlugAsync(slug.Trim());

                return category == null || category.Id == request.Id;
            }).WithMessage("Slug already exists");

        RuleFor(x => x.Description)
            .MaximumLength(500)
            .When(x => !string.IsNullOrWhiteSpace(x.Description));

        RuleFor(x => x.ParentId)
            .MustAsync(async (parentId, cancellation) =>
            {
                if (parentId == null) return true;
                var category = await _uow.Categories.GetByIdAsync(parentId.Value);
                return category != null;
            })
            .WithMessage("Parent category does not exist");

        RuleFor(x => x.IsActive)
            .MustAsync(async (request, isActive, cancellation) =>
            {
                var category = await _uow.Categories.GetByIdAsync(request.Id);
                return category != null;
            })
            .WithMessage("Category does not exist");
    }
}
