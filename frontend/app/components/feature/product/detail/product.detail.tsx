import { useState } from "react";
import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import {
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  Share2,
  Package,
  Truck,
  Shield,
  AlertCircle,
  Loader2,
} from "lucide-react";
import type { GetProductDetailResponse } from "~/services/product/dto/get-product.response";
import { formatCurrency, formatImageUrl } from "~/common/helpers/format.helper";
import { toast } from "sonner";
import ProductReview from "./product.review";
import ProductSimilar from "./product.similar";
import { cartService } from "~/services/cart/cart.service";
import { getFirstErrorMessage } from "~/common/helpers/get-err-mess.api";
import useAuth from "~/store/auth/auth.hook";
import { useNavigate } from "react-router";

interface ProductDetailProps {
  product: GetProductDetailResponse;
}

const ProductDetail = ({ product }: ProductDetailProps) => {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  const isOutOfStock = product.stockQuantity === 0;
  const isLowStock = product.stockQuantity > 0 && product.stockQuantity < 10;

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= product.stockQuantity) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    if (isAddingToCart) return;

    // Check if user is authenticated
    if (!auth.isLogin) {
      toast.error("Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng", {
        description: "Bạn cần có tài khoản để thực hiện thao tác này",
        action: {
          label: "Đăng nhập",
          onClick: () => navigate("/login"),
        },
        duration: 5000,
      });
      return;
    }

    setIsAddingToCart(true);
    try {
      const response = await cartService.addToCart({
        productId: product.id,
        quantity: quantity,
      });

      if (response.success) {
        toast.success(`Đã thêm ${quantity} sản phẩm vào giỏ hàng`, {
          description: `${product.name}`,
          duration: 3000,
        });
        // Reset quantity to 1 after successful add
        setQuantity(1);
      } else {
        const errorMessage = response.errors
          ? getFirstErrorMessage(response as any) || response.message
          : response.message;
        toast.error("Không thể thêm vào giỏ hàng", {
          description: errorMessage || "Vui lòng thử lại sau",
          duration: 4000,
        });
      }
    } catch (error) {
      toast.error("Đã xảy ra lỗi", {
        description: "Không thể kết nối đến server. Vui lòng thử lại sau.",
        duration: 4000,
      });
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleToggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(
      isWishlisted
        ? "Đã xóa khỏi danh sách yêu thích"
        : "Đã thêm vào danh sách yêu thích",
    );
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description || "",
          url: window.location.href,
        });
      } catch (error) {
        console.log("Share cancelled");
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Đã sao chép liên kết");
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 lg:py-10">
      {/* Product Info Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg border bg-muted">
            <img
              src={formatImageUrl(product.image)}
              alt={product.name}
              className="h-full w-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "/placeholder-product.png";
              }}
            />
          </div>

          {/* Product Features */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="p-4">
              <div className="flex flex-col items-center text-center space-y-2">
                <Truck className="h-6 w-6 text-primary" />
                <p className="text-xs font-medium">Giao hàng miễn phí</p>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex flex-col items-center text-center space-y-2">
                <Shield className="h-6 w-6 text-primary" />
                <p className="text-xs font-medium">Bảo hành chính hãng</p>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex flex-col items-center text-center space-y-2">
                <Package className="h-6 w-6 text-primary" />
                <p className="text-xs font-medium">Đổi trả dễ dàng</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          {/* Title and Status */}
          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 flex-wrap">
              {!product.isActive && (
                <Badge variant="secondary">Ngừng bán</Badge>
              )}
              {isOutOfStock && product.isActive && (
                <Badge variant="destructive">Hết hàng</Badge>
              )}
              {isLowStock && product.isActive && (
                <Badge
                  variant="outline"
                  className="bg-yellow-500/10 text-yellow-700 border-yellow-600"
                >
                  Chỉ còn {product.stockQuantity} sản phẩm
                </Badge>
              )}
              {product.stockQuantity >= 10 && product.isActive && (
                <Badge
                  variant="outline"
                  className="bg-green-500/10 text-green-700 border-green-600"
                >
                  Còn hàng
                </Badge>
              )}
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-primary">
                {formatCurrency(product.price)}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Giá đã bao gồm VAT</p>
          </div>

          <Separator />

          {/* Description Preview */}
          {product.description && (
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Mô tả sản phẩm</h3>
              <p className="text-muted-foreground line-clamp-3">
                {product.description}
              </p>
            </div>
          )}

          {/* Quantity Selector */}
          {!isOutOfStock && product.isActive && (
            <div className="space-y-3">
              <h3 className="font-semibold">Số lượng</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stockQuantity}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.stockQuantity} sản phẩm có sẵn
                </span>
              </div>
            </div>
          )}

          {/* Out of Stock Warning */}
          {isOutOfStock && product.isActive && (
            <Card className="bg-destructive/10 border-destructive/20">
              <CardContent className="p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium text-destructive">
                    Sản phẩm tạm hết hàng
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Vui lòng quay lại sau hoặc liên hệ với chúng tôi để được tư
                    vấn
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              size="lg"
              className="flex-1"
              onClick={handleAddToCart}
              disabled={isOutOfStock || !product.isActive || isAddingToCart}
            >
              {isAddingToCart ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Đang thêm...
                </>
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {isOutOfStock ? "Hết hàng" : "Thêm vào giỏ"}
                </>
              )}
            </Button>
            <Button
              size="lg"
              variant={isWishlisted ? "default" : "outline"}
              onClick={handleToggleWishlist}
            >
              <Heart
                className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`}
              />
            </Button>
            <Button size="lg" variant="outline" onClick={handleShare}>
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="description" className="mb-12">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="description">Mô tả chi tiết</TabsTrigger>
          <TabsTrigger value="reviews">Đánh giá</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="prose prose-sm max-w-none">
                {product.description ? (
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {product.description}
                  </p>
                ) : (
                  <p className="text-muted-foreground italic">
                    Chưa có mô tả chi tiết cho sản phẩm này.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reviews" className="mt-6">
          <ProductReview productId={product.id} />
        </TabsContent>
      </Tabs>

      {/* Similar Products */}
      <ProductSimilar
        categoryId={product.parentCategoryId}
        currentProductId={product.id}
      />
    </div>
  );
};

export default ProductDetail;
