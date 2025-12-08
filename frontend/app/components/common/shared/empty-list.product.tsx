import { Package, Search, ShoppingBag } from "lucide-react";
import { Button } from "~/components/ui/button";

interface EmptyListProductProps {
  title?: string;
  description?: string;
  showAction?: boolean;
  onAction?: () => void;
  actionLabel?: string;
}

const EmptyListProduct = ({
  title = "Không tìm thấy sản phẩm nào",
  description = "Thử điều chỉnh bộ lọc hoặc tìm kiếm với từ khóa khác",
  showAction = false,
  onAction,
  actionLabel = "Xóa bộ lọc",
}: EmptyListProductProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-16 lg:py-20 px-4">
      <div className="relative mb-6">
        <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center">
          <ShoppingBag className="h-12 w-12 text-muted-foreground" />
        </div>
        <div className="absolute -top-2 -right-2 h-10 w-10 rounded-full bg-background border-2 border-muted flex items-center justify-center">
          <Search className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>

      <h3 className="text-xl md:text-2xl font-semibold mb-2 text-center">
        {title}
      </h3>
      <p className="text-muted-foreground text-center max-w-md mb-6">
        {description}
      </p>

      {showAction && onAction && (
        <Button onClick={onAction} variant="outline" size="lg">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyListProduct;
