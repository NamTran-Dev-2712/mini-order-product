import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import type { ProductStats } from "~/types/entities/product.types";
import StatisticCardLoading from "~/components/common/loading/statistic.card-loading";
import StatisticCard from "~/components/common/card/admin/statistic.card";
import { Package, DollarSign, TrendingUp, AlertTriangle } from "lucide-react";

interface ProductQuickStatisticProps {
  stats: ProductStats;
  isLoading?: boolean;
}

const ProductQuickStatistic = ({
  stats,
  isLoading = false,
}: ProductQuickStatisticProps) => {
  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <StatisticCardLoading key={i} />
        ))}
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatisticCard
        title="Tổng số sản phẩm"
        value={stats.total}
        description="Tất cả sản phẩm trong hệ thống"
        icon={<Package />}
      />

      <StatisticCard
        title="Sản phẩm hoạt động"
        value={stats.active}
        description="Sản phẩm đang kinh doanh"
        active={true}
      />

      <StatisticCard
        title="Tổng giá trị tồn kho"
        value={formatCurrency(stats.totalValue)}
        description="Giá trị toàn bộ hàng tồn kho"
        icon={<DollarSign />}
      />

      <StatisticCard
        title="Sắp hết hàng"
        value={stats.lowStock}
        description="Sản phẩm có tồn kho < 10"
        inactive={stats.lowStock > 0}
        icon={<AlertTriangle />}
      />
    </div>
  );
};

export default ProductQuickStatistic;
