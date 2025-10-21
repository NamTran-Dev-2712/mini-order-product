import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import type { CategoryStats } from "~/types/entities/category.types";
import StatisticCardLoading from "~/components/common/loading/statistic.card-loading";
import StatisticCard from "~/components/common/card/admin/statistic.card";
import { BadgeCheck, BadgeDollarSign, BadgeX } from "lucide-react";

interface CategoryQuickStatisticProps {
  stats: CategoryStats;
  isLoading?: boolean;
}

const CategoryQuickStatistic = ({
  stats,
  isLoading = false,
}: CategoryQuickStatisticProps) => {
  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <StatisticCardLoading key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <StatisticCard
        title="Tổng số danh mục"
        value={stats.total}
        description="Tất cả danh mục trong hệ thống"
        icon={<BadgeDollarSign />}
      />

      <StatisticCard
        title="Danh mục hoạt động"
        value={stats.active}
        description="Danh mục hoạt động trong hệ thống"
        active={true}
      />

      <StatisticCard
        title="Danh mục không hoạt động"
        value={stats.inactive}
        description="Danh mục không hoạt động trong hệ thống"
        inactive={true}
      />
    </div>
  );
};

export default CategoryQuickStatistic;
