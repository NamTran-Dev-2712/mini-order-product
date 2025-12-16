
public class CookieService : ICookieService
{
    private readonly IConfiguration _configuration;

    public CookieService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public void DeleteAuthCookie(HttpResponse response)
    {
        response.Cookies.Delete("access_token");
        response.Cookies.Delete("refresh_token");
    }

    public void SetAuthCookie(HttpResponse response, string accessToken, string refreshToken)
    {
        string accessTokenExpiryMinutes = _configuration.GetSection("Jwt")["AccessTokenExpiryMinutes"];
        string refreshTokenExpiryMinutes = _configuration.GetSection("Jwt")["RefreshTokenExpiryMinutes"];
        bool useHttps = _configuration.GetValue<bool>("UseHttps");

        var accessTokenCookieOptions = new CookieOptions
        {
            Expires = DateTime.Now.AddMinutes(Convert.ToDouble(accessTokenExpiryMinutes)),
            HttpOnly = true,
            Secure = useHttps,
            SameSite = useHttps ? SameSiteMode.None : SameSiteMode.Strict
        };

        var refreshTokenCookieOptions = new CookieOptions
        {
            Expires = DateTime.Now.AddMinutes(Convert.ToDouble(refreshTokenExpiryMinutes)),
            HttpOnly = true,
            Secure = useHttps,
            SameSite = useHttps ? SameSiteMode.None : SameSiteMode.Strict
        };

        response.Cookies.Append("access_token", accessToken, accessTokenCookieOptions);
        response.Cookies.Append("refresh_token", refreshToken, refreshTokenCookieOptions);
    }
}