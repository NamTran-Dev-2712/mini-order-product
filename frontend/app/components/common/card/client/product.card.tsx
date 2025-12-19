import { Card, CardContent, CardFooter } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { ShoppingCart, Eye, Package } from "lucide-react";
import type { ProductResponse } from "~/services/product/dto/get-product.response";
import { formatImageUrl } from "~/common/helpers/format.helper";
import { Link } from "react-router";
import useAuth from "~/store/auth/auth.hook";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { cartService } from "~/services/cart/cart.service";
import { getFirstErrorMessage } from "~/common/helpers/get-err-mess.api";
import { useState } from "react";
import { Spinner } from "~/components/ui/spinner";

interface ProductCardProps {
  product: ProductResponse;
  onViewDetail?: (product: ProductResponse) => void;
}

const ProductCard = ({ product, onViewDetail }: ProductCardProps) => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const isOutOfStock = product.stockQuantity === 0;
  const isLowStock = product.stockQuantity > 0 && product.stockQuantity < 10;

  const handleAddToCart = async (product: ProductResponse) => {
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

    setLoading(true);
    try {
      const response = await cartService.addToCart({
        productId: product.id,
        quantity: 1,
      });

      if (response.success) {
        toast.success(`Đã thêm ${1} sản phẩm vào giỏ hàng`, {
          description: `${product.name}`,
          duration: 3000,
        });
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
    }

    setLoading(false);
  };

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link to={`/products/${product.slug}`}>
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={formatImageUrl(product.image)}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/placeholder-product.png";
            }}
          />

          {/* Status Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-2">
            {!product.isActive && (
              <Badge variant="secondary" className="shadow-md">
                Ngừng bán
              </Badge>
            )}
            {isOutOfStock && product.isActive && (
              <Badge variant="destructive" className="shadow-md">
                Hết hàng
              </Badge>
            )}
            {isLowStock && product.isActive && (
              <Badge
                variant="outline"
                className="bg-yellow-500/90 text-white border-yellow-600 shadow-md"
              >
                Sắp hết
              </Badge>
            )}
          </div>

          {/* Quick Actions Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full"
              onClick={(e) => {
                e.preventDefault();
                onViewDetail?.(product);
              }}
            >
              <Eye className="h-4 w-4" />
            </Button>
            {!isOutOfStock && product.isActive && (
              <Button
                size="icon"
                variant="default"
                className="rounded-full"
                onClick={(e) => {
                  e.preventDefault();
                  handleAddToCart(product);
                }}
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </Link>

      <CardContent className="p-4 space-y-2">
        {/* Category */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Package className="h-3 w-3" />
          <span className="line-clamp-1">{product.categoryName}</span>
        </div>

        {/* Product Name */}
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-semibold text-base line-clamp-2 min-h-12 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-primary">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Stock Info */}
        <div className="text-xs text-muted-foreground">
          {isOutOfStock ? (
            <span className="text-destructive font-medium">Hết hàng</span>
          ) : (
            <span>
              Còn <span className="font-medium">{product.stockQuantity}</span>{" "}
              sản phẩm
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          disabled={isOutOfStock || !product.isActive || loading}
          onClick={() => handleAddToCart(product)}
        >
          {isOutOfStock ? (
            "Hết hàng"
          ) : loading ? (
            <Spinner></Spinner>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Thêm vào giỏ
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
