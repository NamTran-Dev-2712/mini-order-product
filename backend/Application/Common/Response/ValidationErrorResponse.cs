using Microsoft.AspNetCore.Mvc.ModelBinding;

public class ValidationErrorResponse : ApiResponse<object>
{
    public Dictionary<string, string[]> Errors { get; set; } = new();

    public ValidationErrorResponse()
        : base(false, "Validation errors occurred")
    {
    }

    public static ValidationErrorResponse CreateFromModelState(ModelStateDictionary modelState)
    {
        var response = new ValidationErrorResponse();

        foreach (var key in modelState.Keys)
        {
            var errors = modelState[key]?.Errors
                .Select(e => e.ErrorMessage)
                .ToArray() ?? Array.Empty<string>();

            if (errors.Length > 0)
            {
                response.Errors.Add(key, errors);
            }
        }

        return response;
    }
}