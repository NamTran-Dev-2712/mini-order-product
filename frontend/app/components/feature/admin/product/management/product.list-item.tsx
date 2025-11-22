import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import type { ProductResponse } from "~/services/product/dto/get-product.response";
import {
  Trash2,
  SquarePen,
  EllipsisVertical,
  Package,
  AlertTriangle,
} from "lucide-react";
import {
  formatCurrency,
  formatDate,
  formatImageUrl,
} from "~/common/helpers/format.helper";

interface ProductListItemProps {
  product: ProductResponse;
  onEdit: (product: ProductResponse) => void;
  onDelete: (product: ProductResponse) => void;
  isLoading?: boolean;
}

const ProductListItem = ({
  product,
  onEdit,
  onDelete,
  isLoading = false,
}: ProductListItemProps) => {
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
    <tr className="hover:bg-muted/50 transition-colors">
      {/* Product Image & Name */}
      <td className="p-2 align-middle">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-md bg-muted overflow-hidden">
            {product.image ? (
              <img
                src={formatImageUrl(product.image)}
                alt={product.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/placeholder-product.png";
                }}
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <Package className="h-6 w-6 text-muted-foreground" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium truncate">{product.name}</div>
            <code className="text-xs text-muted-foreground bg-muted px-1 py-0.5 rounded">
              {product.slug}
            </code>
          </div>
        </div>
      </td>

      {/* Category */}
      <td className="p-2 align-middle">
        <div className="text-sm">
          {product.categoryName ? (
            <Badge variant="outline" className="text-xs">
              {product.categoryName}
            </Badge>
          ) : (
            <span className="text-muted-foreground/50 text-sm">—</span>
          )}
        </div>
      </td>

      {/* Price */}
      <td className="p-2 align-middle">
        <div className="font-medium text-green-600">
          {formatCurrency(product.price)}
        </div>
      </td>

      {/* Stock */}
      <td className="p-2 align-middle">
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
      </td>

      {/* Status */}
      <td className="p-2 align-middle">
        <Badge
          variant={product.isActive ? "default" : "secondary"}
          className={
            product.isActive
              ? "bg-green-500 hover:bg-green-600"
              : "bg-gray-100 text-gray-600"
          }
        >
          {product.isActive ? "Hoạt động" : "Không hoạt động"}
        </Badge>
      </td>

      {/* Created At */}
      <td className="p-2 align-middle">
        <div className="text-sm text-muted-foreground">
          {formatDate(product.createAt)}
        </div>
      </td>

      {/* Actions */}
      <td className="p-2 align-middle">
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
      </td>
    </tr>
  );
};

export default ProductListItem;
