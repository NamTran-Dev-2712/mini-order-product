public interface ICookieService
{
    void SetAuthCookie(HttpResponse response, string accessToken, string refreshToken);
    void DeleteAuthCookie(HttpResponse response);
}
