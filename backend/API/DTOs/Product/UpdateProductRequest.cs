public class UpdateProductRequest : CreateProductRequest
{
    public int Id { get; set; }
    public bool IsUpdateImage { get; set; }
}
