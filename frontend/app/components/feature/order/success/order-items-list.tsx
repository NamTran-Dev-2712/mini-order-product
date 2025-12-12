import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { Package } from "lucide-react";
import type { OrderItemDetailResponse } from "~/services/order/dto/get-order.response";
import { formatCurrency, formatImageUrl } from "~/common/helpers/format.helper";
import { Link } from "react-router";

interface OrderItemsListProps {
  items: OrderItemDetailResponse[];
}

const OrderItemsList = ({ items }: OrderItemsListProps) => {
  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Package className="h-5 w-5" />
            Sản phẩm đã đặt
          </h2>
          <Badge variant="secondary" className="text-sm">
            {items.length} sản phẩm
          </Badge>
        </div>

        <Separator />

        {/* Items List */}
        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={item.id}>
              <div className="flex gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                {/* Product Image */}
                <Link
                  to={`/products/${item.productSlug}`}
                  className="shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-muted hover:opacity-80 transition-opacity"
                >
                  <img
                    src={formatImageUrl(item.productImage || "")}
                    alt={item.productName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "/placeholder-product.png";
                    }}
                  />
                </Link>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/products/${item.productSlug}`}
                    className="font-semibold text-base md:text-lg hover:text-primary transition-colors line-clamp-2 block mb-2"
                  >
                    {item.productName}
                  </Link>

                  {/* Price and Quantity */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <span>Đơn giá:</span>
                      <span className="font-semibold text-foreground">
                        {formatCurrency(item.price)}
                      </span>
                      <span>×</span>
                      <Badge variant="outline" className="font-semibold">
                        {item.quantity}
                      </Badge>
                    </div>

                    {/* Total Price */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm text-muted-foreground">
                        Thành tiền:
                      </span>
                      <span className="text-lg md:text-xl font-bold text-primary">
                        {formatCurrency(item.totalPrice)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Separator between items */}
              {index < items.length - 1 && <Separator className="my-2" />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default OrderItemsList;
