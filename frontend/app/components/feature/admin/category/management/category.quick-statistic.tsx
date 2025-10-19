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
        title="Total Categories"
        value={stats.total}
        description="All categories in the system"
        icon={<BadgeDollarSign />}
      />

      <StatisticCard
        title="Active Categories"
        value={stats.active}
        description="Active categories in the system"
        active={true}
      />

      <StatisticCard
        title="Inactive Categories"
        value={stats.inactive}
        description="Inactive categories in the system"
        inactive={true}
      />
    </div>
  );
};

export default CategoryQuickStatistic;
