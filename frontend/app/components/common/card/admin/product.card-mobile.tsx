import { Card, CardContent, CardHeader } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import type { Product } from "~/types/entities/product.types";
import {
  Package,
  AlertTriangle,
  SquarePen,
  Trash2,
  EllipsisVertical,
  Calendar,
} from "lucide-react";
import { formatCurrency, formatDate } from "~/common/helpers/format.helper";

interface ProductCardMobileProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  isLoading?: boolean;
}

const ProductCardMobile = ({
  product,
  onEdit,
  onDelete,
  isLoading = false,
}: ProductCardMobileProps) => {
  const handleEdit = () => {
    onEdit(product);
  };

  const handleDelete = () => {
    onDelete(product);
  };

  const getStockStatus = () => {
    if (product.stockQuantity === 0) {
      return { label: "Hết hàng", variant: "destructive" as const };
    } else if (product.stockQuantity < 10) {
      return {
        label: `Sắp hết (${product.stockQuantity})`,
        variant: "secondary" as const,
      };
    } else {
      return {
        label: `Còn hàng (${product.stockQuantity})`,
        variant: "default" as const,
      };
    }
  };

  const stockStatus = getStockStatus();

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          {/* Product Image */}
          <div className="h-16 w-16 rounded-md bg-muted overflow-hidden shrink-0">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/placeholder-product.png";
                }}
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold leading-tight truncate">
                  {product.name}
                </h3>
                <code className="text-xs text-muted-foreground bg-muted px-1 py-0.5 rounded">
                  {product.slug}
                </code>
              </div>

              <div className="flex flex-col items-end gap-2">
                <Badge
                  variant={product.isActive ? "default" : "secondary"}
                  className={
                    product.isActive
                      ? "bg-green-500 hover:bg-green-600"
                      : "bg-gray-100 text-gray-600"
                  }
                >
                  {product.isActive ? "Active" : "Inactive"}
                </Badge>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={isLoading}
                      className="h-8 w-8 p-0"
                    >
                      <EllipsisVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={handleEdit}>
                      <SquarePen className="mr-2 h-4 w-4" />
                      Chỉnh sửa
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={handleDelete}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Xóa
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Giá:</span>
          <span className="font-semibold text-green-600 text-lg">
            {formatCurrency(product.price)}
          </span>
        </div>

        {/* Category */}
        {product.category && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Danh mục:</span>
            <Badge variant="outline" className="text-xs">
              {product.category.name}
            </Badge>
          </div>
        )}

        {/* Stock Status */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Tồn kho:</span>
          <div className="flex items-center gap-2">
            <Badge
              variant={stockStatus.variant}
              className={
                stockStatus.variant === "destructive"
                  ? "bg-red-500 hover:bg-red-600"
                  : stockStatus.variant === "secondary"
                    ? "bg-orange-100 text-orange-800 hover:bg-orange-200"
                    : ""
              }
            >
              {stockStatus.label}
            </Badge>
            {product.stockQuantity < 10 && product.stockQuantity > 0 && (
              <AlertTriangle className="h-4 w-4 text-orange-500" />
            )}
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div className="text-sm text-muted-foreground">
            <p className="line-clamp-2">{product.description}</p>
          </div>
        )}

        {/* Created Date */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="h-4 w-4" />
          Created {formatDate(product.createAt)}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCardMobile;
