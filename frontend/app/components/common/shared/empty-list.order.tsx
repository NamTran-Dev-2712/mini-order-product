import { Package, ShoppingCart } from "lucide-react";
import { Button } from "~/components/ui/button";

const EmptyListOrder = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="relative mb-6">
        <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center">
          <Package className="h-12 w-12 text-muted-foreground" />
        </div>
        <div className="absolute -bottom-2 -right-2 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
          <ShoppingCart className="h-5 w-5 text-primary" />
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-2">Không có đơn hàng nào</h3>
      <p className="text-muted-foreground text-center max-w-md mb-6">
        Chưa có đơn hàng nào phù hợp với bộ lọc của bạn. Thử thay đổi bộ lọc
        hoặc chờ khách hàng đặt hàng.
      </p>
    </div>
  );
};

export default EmptyListOrder;
