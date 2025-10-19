import React from "react";
import { Loader2 } from "lucide-react";
import TableLoading from "../table.loading";
import CardItemLoading from "../card-item.loading";

const CategoryLoading = () => {
  return (
    <div className="space-y-6">
      {/* Loading indicator */}
      <div className="flex items-center justify-center py-4">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <span className="ml-2 text-sm text-muted-foreground">
          Loading categories...
        </span>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block">
        <TableLoading
          columns={4}
          rows={5}
          showHeader={true}
          showPagination={true}
        />
      </div>

      {/* Tablet View */}
      <div className="hidden md:block lg:hidden">
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((index) => (
            <CardItemLoading
              key={index}
              showIcon={true}
              showTitle={true}
              showDescription={true}
              showFooter={true}
              lines={2}
            />
          ))}
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {[1, 2, 3].map((index) => (
          <CardItemLoading
            key={index}
            showIcon={true}
            showTitle={true}
            showDescription={true}
            showFooter={true}
            lines={3}
          />
        ))}
      </div>

      {/* Pagination Skeleton for all views */}
      <div className="flex items-center justify-between">
        <div className="h-4 w-32 bg-muted animate-pulse rounded" />
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 bg-muted animate-pulse rounded-md" />
          <div className="h-8 w-8 bg-muted animate-pulse rounded-md" />
          <div className="h-8 w-8 bg-muted animate-pulse rounded-md" />
        </div>
      </div>
    </div>
  );
};

export default CategoryLoading;
