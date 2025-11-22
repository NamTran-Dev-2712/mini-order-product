using Application.Common.Exceptions;
using Microsoft.AspNetCore.Http;
using System.Net;
using System.Text.Json;

public class ExceptionMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionMiddleware> _logger;

    public ExceptionMiddleware(RequestDelegate next, ILogger<ExceptionMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            await HandleExceptionAsync(context, ex);
        }
    }

    private async Task HandleExceptionAsync(HttpContext context, Exception exception)
    {
        context.Response.ContentType = "application/json";

        // Xác định mã trạng thái và response dựa trên loại exception
        (int StatusCode, string Message) response;

        switch (exception)
        {
            case BadRequestException badEx:
                response = (StatusCodes.Status400BadRequest, badEx.Message);
                break;

            case NotFoundException notFoundEx:
                response = (StatusCodes.Status404NotFound, notFoundEx.Message);
                break;

            case UnauthorizedException unauthEx:
                response = (StatusCodes.Status401Unauthorized, unauthEx.Message);
                break;

            case ForbiddenException forbiddenEx:
                response = (StatusCodes.Status403Forbidden, forbiddenEx.Message);
                break;

            default:
                // Log lỗi không mong muốn
                _logger.LogError(exception, "An unhandled exception occurred");
                response = (StatusCodes.Status500InternalServerError, "An internal server error occurred");
                break;
        }

        context.Response.StatusCode = response.StatusCode;

        var errorResponse = new ErrorResponse
        {
            StatusCode = response.StatusCode,
            Message = response.Message,
            Timestamp = DateTime.UtcNow
        };

        await context.Response.WriteAsync(JsonSerializer.Serialize(errorResponse));
    }
}

// Class để định dạng response lỗi
public class ErrorResponse
{
    public int StatusCode { get; set; }
    public string Message { get; set; }
    public DateTime Timestamp { get; set; }
}