import { useState, useEffect } from "react";
import { Button } from "~/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Badge } from "~/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { Calendar } from "lucide-react";
import { Filter, X, RefreshCw } from "lucide-react";
import { OrderStatus, OrderSortBy } from "~/types/entities/order.types";

interface OrderFilterProps {
  status?: OrderStatus;
  fromDate?: string;
  toDate?: string;
  sortBy: OrderSortBy;
  search?: string;
  onFilterChange: (filters: {
    status?: OrderStatus;
    fromDate?: string;
    toDate?: string;
    sortBy: OrderSortBy;
    search?: string;
  }) => void;
  onReset: () => void;
}

const orderStatusLabels: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: "Chờ xác nhận",
  [OrderStatus.CONFIRMED]: "Đã xác nhận",
  [OrderStatus.SHIPPING]: "Đang giao",
  [OrderStatus.COMPLETED]: "Hoàn thành",
  [OrderStatus.CANCELLED]: "Đã hủy",
};

const orderStatusColors: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: "bg-yellow-500/10 text-yellow-700 border-yellow-600",
  [OrderStatus.CONFIRMED]: "bg-blue-500/10 text-blue-700 border-blue-600",
  [OrderStatus.SHIPPING]: "bg-purple-500/10 text-purple-700 border-purple-600",
  [OrderStatus.COMPLETED]: "bg-green-500/10 text-green-700 border-green-600",
  [OrderStatus.CANCELLED]: "bg-red-500/10 text-red-700 border-red-600",
};

const sortByLabels: Record<OrderSortBy, string> = {
  [OrderSortBy.CREATE_AT_DESC]: "Mới nhất",
  [OrderSortBy.CREATE_AT_ASC]: "Cũ nhất",
  [OrderSortBy.TOTAL_AMOUNT_DESC]: "Giá cao nhất",
  [OrderSortBy.TOTAL_AMOUNT_ASC]: "Giá thấp nhất",
  [OrderSortBy.STATUS_ASC]: "Trạng thái A-Z",
  [OrderSortBy.STATUS_DESC]: "Trạng thái Z-A",
};

const OrderFilter = ({
  status,
  fromDate,
  toDate,
  sortBy,
  search,
  onFilterChange,
  onReset,
}: OrderFilterProps) => {
  const [localStatus, setLocalStatus] = useState<OrderStatus | undefined>(
    status,
  );
  const [localFromDate, setLocalFromDate] = useState(fromDate || "");
  const [localToDate, setLocalToDate] = useState(toDate || "");
  const [localSortBy, setLocalSortBy] = useState(sortBy);
  const [localSearch, setLocalSearch] = useState(search || "");
  const [isOpen, setIsOpen] = useState(false);

  const activeFilterCount = [status, fromDate, toDate, search].filter(
    Boolean,
  ).length;

  const handleApplyFilter = () => {
    onFilterChange({
      status: localStatus,
      fromDate: localFromDate || undefined,
      toDate: localToDate || undefined,
      sortBy: localSortBy,
      search: localSearch || undefined,
    });
    setIsOpen(false);
  };

  const handleReset = () => {
    setLocalStatus(undefined);
    setLocalFromDate("");
    setLocalToDate("");
    setLocalSortBy(OrderSortBy.CREATE_AT_DESC);
    setLocalSearch("");
    onReset();
    setIsOpen(false);
  };

  const handleRemoveStatus = () => {
    setLocalStatus(undefined);
    onFilterChange({
      status: undefined,
      fromDate: localFromDate || undefined,
      toDate: localToDate || undefined,
      sortBy: localSortBy,
    });
  };

  const handleRemoveDateRange = () => {
    setLocalFromDate("");
    setLocalToDate("");
    onFilterChange({
      status: localStatus,
      fromDate: undefined,
      toDate: undefined,
      sortBy: localSortBy,
    });
  };

  return (
    <div className="space-y-4">
      {/* Desktop Filter */}
      <div className="hidden md:flex items-center gap-4 flex-wrap">
        {/* Search */}
        <div className="flex-1 min-w-[250px]">
          <Input
            placeholder="Tìm kiếm theo username hoặc email"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleApplyFilter();
              }
            }}
          />
        </div>

        {/* Status Filter */}
        <div className="flex-1 min-w-[200px]">
          <Select
            value={localStatus || "all"}
            onValueChange={(value) => {
              const newStatus =
                value === "all" ? undefined : (value as OrderStatus);
              setLocalStatus(newStatus);
              onFilterChange({
                status: newStatus,
                fromDate: localFromDate || undefined,
                toDate: localToDate || undefined,
                sortBy: localSortBy,
              });
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả trạng thái</SelectItem>
              {Object.entries(orderStatusLabels).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date Range */}
        <Popover>
          <PopoverTrigger>
            <Button variant="outline" className="min-w-[200px] justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              {fromDate || toDate
                ? `${fromDate || "..."} - ${toDate || "..."}`
                : "Chọn ngày"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="from-date">Từ ngày</Label>
                <Input
                  id="from-date"
                  type="date"
                  value={localFromDate}
                  onChange={(e) => setLocalFromDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="to-date">Đến ngày</Label>
                <Input
                  id="to-date"
                  type="date"
                  value={localToDate}
                  onChange={(e) => setLocalToDate(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setLocalFromDate("");
                    setLocalToDate("");
                  }}
                >
                  Xóa
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={handleApplyFilter}
                >
                  Áp dụng
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Sort By */}
        <div className="flex-1 min-w-[200px]">
          <Select
            value={localSortBy}
            onValueChange={(value) => {
              const newSortBy = value as OrderSortBy;
              setLocalSortBy(newSortBy);
              onFilterChange({
                status: localStatus,
                fromDate: localFromDate || undefined,
                toDate: localToDate || undefined,
                sortBy: newSortBy,
              });
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(sortByLabels).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Reset Button */}
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="icon" onClick={handleReset}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Mobile Filter */}
      <div className="md:hidden flex items-center gap-2">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="flex-1">
              <Filter className="mr-2 h-4 w-4" />
              Lọc đơn hàng
              {activeFilterCount > 0 && (
                <Badge
                  variant="secondary"
                  className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center"
                >
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full sm:max-w-md">
            <SheetHeader>
              <SheetTitle>Lọc đơn hàng</SheetTitle>
              <SheetDescription>
                Chọn bộ lọc để tìm kiếm đơn hàng
              </SheetDescription>
            </SheetHeader>
            <div className="mt-6 space-y-6">
              {/* Search */}
              <div className="space-y-2">
                <Label>Tìm kiếm</Label>
                <Input
                  placeholder="Mã đơn, tên khách hàng..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                />
              </div>

              {/* Status */}
              <div className="space-y-2">
                <Label>Trạng thái</Label>
                <Select
                  value={localStatus || "all"}
                  onValueChange={(value) =>
                    setLocalStatus(
                      value === "all" ? undefined : (value as OrderStatus),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả trạng thái</SelectItem>
                    {Object.entries(orderStatusLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date Range */}
              <div className="space-y-4">
                <Label>Khoảng thời gian</Label>
                <div className="space-y-2">
                  <Input
                    type="date"
                    placeholder="Từ ngày"
                    value={localFromDate}
                    onChange={(e) => setLocalFromDate(e.target.value)}
                  />
                  <Input
                    type="date"
                    placeholder="Đến ngày"
                    value={localToDate}
                    onChange={(e) => setLocalToDate(e.target.value)}
                  />
                </div>
              </div>

              {/* Sort By */}
              <div className="space-y-2">
                <Label>Sắp xếp</Label>
                <Select
                  value={localSortBy}
                  onValueChange={(value) =>
                    setLocalSortBy(value as OrderSortBy)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(sortByLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={handleReset}
                >
                  Đặt lại
                </Button>
                <Button className="flex-1" onClick={handleApplyFilter}>
                  Áp dụng
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Sort Quick Select */}
        <Select
          value={localSortBy}
          onValueChange={(value) => {
            const newSortBy = value as OrderSortBy;
            setLocalSortBy(newSortBy);
            onFilterChange({
              status: localStatus,
              fromDate: localFromDate || undefined,
              toDate: localToDate || undefined,
              sortBy: newSortBy,
            });
          }}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(sortByLabels).map(([key, label]) => (
              <SelectItem key={key} value={key}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Active Filters Display */}
      {activeFilterCount > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground">Lọc:</span>
          {status && (
            <Badge variant="outline" className={orderStatusColors[status]}>
              {orderStatusLabels[status]}
              <button
                onClick={handleRemoveStatus}
                className="ml-2 hover:bg-black/10 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {(fromDate || toDate) && (
            <Badge variant="outline">
              {fromDate || "..."} - {toDate || "..."}
              <button
                onClick={handleRemoveDateRange}
                className="ml-2 hover:bg-black/10 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
};

export default OrderFilter;
export { orderStatusLabels, orderStatusColors };
