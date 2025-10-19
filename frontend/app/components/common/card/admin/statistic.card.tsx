import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { cn } from "~/lib/utils";

interface StatisticCardProps {
  title: string;
  value: number | string;
  description: string;
  icon?: React.ReactNode;
  active?: boolean;
  inactive?: boolean;
}

const StatisticCard = ({
  title,
  value,
  description,
  icon,
  active,
  inactive,
}: StatisticCardProps) => {
  const isActive = !!active;
  const isInactive = !!inactive;

  const valueClass = cn("text-2xl font-bold", {
    "text-green-600": isActive,
    "text-muted-foreground": isInactive,
  });

  const badge = isActive ? (
    <Badge variant="default" className="bg-green-500 hover:bg-green-600">
      Active
    </Badge>
  ) : isInactive ? (
    <Badge variant="secondary">Inactive</Badge>
  ) : (
    icon || null
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {badge}
      </CardHeader>

      <CardContent>
        <div className={valueClass}>{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default StatisticCard;
