using FluentValidation;

public class CreateCategoryValidator : AbstractValidator<CreateCategoryRequest>
{
    private readonly IUnitOfWork _uow;

    public CreateCategoryValidator(IUnitOfWork uow)
    {
        _uow = uow;

        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required")
            .MustAsync(async (name, cancellation) =>
            {
                var category = await _uow.Categories.GetByNameAsync(name.Trim());
                return category == null;
            }).WithMessage("Category already exists");

        RuleFor(x => x.Slug)
            .MustAsync(async (slug, cancellation) =>
            {
                if (string.IsNullOrWhiteSpace(slug)) return true;
                var category = await _uow.Categories.GetBySlugAsync(slug.Trim());
                return category == null;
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
    }
}
