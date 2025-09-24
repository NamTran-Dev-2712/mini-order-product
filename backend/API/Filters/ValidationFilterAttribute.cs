using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

public class ValidationFilterAttribute : ActionFilterAttribute
{
    public override void OnActionExecuting(ActionExecutingContext context)
    {
        if (!context.ModelState.IsValid)
        {
            var errorResponse = ValidationErrorResponse.CreateFromModelState(context.ModelState);
            context.Result = new BadRequestObjectResult(errorResponse);
        }
    }
}