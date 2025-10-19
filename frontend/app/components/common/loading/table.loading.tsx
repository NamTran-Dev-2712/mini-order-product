import React from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader } from "~/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "~/components/ui/table";
import { Skeleton } from "~/components/ui/skeleton";

interface TableLoadingProps {
  columns?: number;
  rows?: number;
  showHeader?: boolean;
  showPagination?: boolean;
}

const TableLoading = ({
  columns = 4,
  rows = 5,
  showHeader = true,
  showPagination = true,
}: TableLoadingProps) => {
  return (
    <div className="space-y-4">
      {/* Loading indicator */}
      <div className="flex items-center justify-center py-4">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        <span className="ml-2 text-sm text-muted-foreground">Loading...</span>
      </div>

      <Card>
        {showHeader && (
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
        )}
        <CardContent>
          <Table>
            {showHeader && (
              <TableHeader>
                <TableRow>
                  {[...Array(columns)].map((_, index) => (
                    <TableHead key={index}>
                      <Skeleton className="h-4 w-20" />
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
            )}
            <TableBody>
              {[...Array(rows)].map((_, rowIndex) => (
                <TableRow key={rowIndex}>
                  {[...Array(columns)].map((_, colIndex) => (
                    <TableCell key={colIndex}>
                      <Skeleton className="h-4 w-full animate-pulse" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        {showPagination && (
          <div className="flex items-center justify-between p-4 border-t">
            <Skeleton className="h-4 w-32 animate-pulse" />
            <div className="flex items-center space-x-2">
              <Skeleton className="h-8 w-8 rounded-md animate-pulse" />
              <Skeleton className="h-8 w-8 rounded-md animate-pulse" />
              <Skeleton className="h-8 w-8 rounded-md animate-pulse" />
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default TableLoading;
