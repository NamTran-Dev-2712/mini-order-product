using Slugify;

public class SlugService : ISlugService
{
    private readonly SlugHelper _slugHelper;

    public SlugService()
    {
        _slugHelper = new SlugHelper();
    }

    public string GenerateSlug(string text)
    {
        return _slugHelper.GenerateSlug(text);
    }
}
