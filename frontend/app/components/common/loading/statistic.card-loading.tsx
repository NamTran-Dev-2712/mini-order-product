import { Card, CardContent, CardHeader } from "~/components/ui/card";

const StatisticCardLoading = () => {
  return (
    <Card className="animate-pulse">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="h-4 w-20 bg-muted rounded"></div>
        <div className="h-4 w-4 bg-muted rounded"></div>
      </CardHeader>
      <CardContent>
        <div className="h-8 w-16 bg-muted rounded"></div>
      </CardContent>
    </Card>
  );
};

export default StatisticCardLoading;
