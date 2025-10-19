import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
} from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";

interface CardItemLoadingProps {
  showIcon?: boolean;
  showTitle?: boolean;
  showDescription?: boolean;
  showFooter?: boolean;
  showAvatar?: boolean;
  lines?: number;
}

const CardItemLoading = ({
  showIcon = true,
  showTitle = true,
  showDescription = true,
  showFooter = true,
  showAvatar = false,
  lines = 3,
}: CardItemLoadingProps) => {
  return (
    <Card className="animate-pulse">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {showAvatar && <Skeleton className="h-10 w-10 rounded-full" />}
            {showIcon && <Skeleton className="h-8 w-8 rounded-lg" />}
            <div className="space-y-2">
              {showTitle && (
                <>
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-3 w-20" />
                </>
              )}
            </div>
          </div>
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {showDescription && (
          <div className="space-y-2">
            {[...Array(lines)].map((_, index) => (
              <Skeleton
                key={index}
                className={`h-4 ${index === 0 ? "w-full" : index === 1 ? "w-5/6" : "w-4/6"}`}
              />
            ))}
          </div>
        )}
      </CardContent>
      {showFooter && (
        <CardFooter className="pt-3">
          <div className="flex items-center justify-between w-full">
            <Skeleton className="h-3 w-24" />
            <div className="flex space-x-2">
              <Skeleton className="h-8 w-8 rounded-md" />
              <Skeleton className="h-8 w-8 rounded-md" />
              <Skeleton className="h-8 w-8 rounded-md" />
            </div>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

export default CardItemLoading;
