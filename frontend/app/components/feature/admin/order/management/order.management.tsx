import { useState } from "react";
import { Card, CardContent } from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { AlertCircle } from "lucide-react";
import { Button } from "~/components/ui/button";
import { OrderStatus, OrderSortBy } from "~/types/entities/order.types";
import { useAdminOrders } from "~/hooks/react-query/use-order-query";
import OrderFilter from "./order.filter";
import OrderTable from "./order.table";
import OrderCardMobile from "~/components/common/card/admin/order.card-mobile";
import OrderDetailDialog from "./order.detail-dialog";
import OrderQuickStatistic from "./order.quick-statistic";
import Pagination from "~/components/common/shared/pagination";
import EmptyListOrder from "~/components/common/shared/empty-list.order";

const OrderManagement = () => {
  // Filter States
  const [status, setStatus] = useState<OrderStatus | undefined>();
  const [fromDate, setFromDate] = useState<string | undefined>();
  const [toDate, setToDate] = useState<string | undefined>();
  const [sortBy, setSortBy] = useState<OrderSortBy>(OrderSortBy.CREATE_AT_DESC);
  const [search, setSearch] = useState<string | undefined>();

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Dialog State
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

  // Fetch Orders
  const { data, isLoading, isError, error } = useAdminOrders({
    status,
    fromDate,
    toDate,
    sortBy,
    search,
    page: currentPage,
    limit: itemsPerPage,
  });

  const orders = data?.orders || [];
  const totalItems = data?.total || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handleFilterChange = (filters: {
    status?: OrderStatus;
    fromDate?: string;
    toDate?: string;
    sortBy: OrderSortBy;
    search?: string;
  }) => {
    setStatus(filters.status);
    setFromDate(filters.fromDate);
    setToDate(filters.toDate);
    setSortBy(filters.sortBy);
    setSearch(filters.search);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handleResetFilter = () => {
    setStatus(undefined);
    setFromDate(undefined);
    setToDate(undefined);
    setSortBy(OrderSortBy.CREATE_AT_DESC);
    setSearch(undefined);
    setCurrentPage(1);
  };

  const handleViewDetail = (orderId: number) => {
    setSelectedOrderId(orderId);
    setIsDetailDialogOpen(true);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  };

  // Error State
  if (isError) {
    return (
      <div className="container mx-auto px-4 py-6">
        <Card className="border-destructive">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="h-16 w-16 text-destructive mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Không thể tải danh sách đơn hàng
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              {error instanceof Error
                ? error.message
                : "Đã xảy ra lỗi khi tải dữ liệu"}
            </p>
            <Button onClick={() => window.location.reload()}>Thử lại</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Quản lý đơn hàng</h1>
        <p className="text-muted-foreground mt-1">
          Xem và quản lý tất cả đơn hàng của khách hàng
        </p>
      </div>

      {/* Stats Cards */}
      <OrderQuickStatistic
        orders={orders}
        totalItems={totalItems}
        isLoading={isLoading}
      />

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <OrderFilter
            status={status}
            fromDate={fromDate}
            toDate={toDate}
            sortBy={sortBy}
            search={search}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilter}
          />
        </CardContent>
      </Card>

      {/* Orders List */}
      <Card>
        <CardContent className="pt-6">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <EmptyListOrder />
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <OrderTable
                  orders={orders}
                  onViewDetail={handleViewDetail}
                  isLoading={isLoading}
                />
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4">
                {orders.map((order) => (
                  <OrderCardMobile
                    key={order.id}
                    order={order}
                    onViewDetail={handleViewDetail}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-6">
                  <Pagination
                    pagination={{
                      currentPage,
                      totalPages,
                      totalItems,
                      itemsPerPage,
                    }}
                    onPageChange={handlePageChange}
                    onItemsPerPageChange={handleItemsPerPageChange}
                    isLoading={isLoading}
                  />
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <OrderDetailDialog
        orderId={selectedOrderId}
        open={isDetailDialogOpen}
        onOpenChange={setIsDetailDialogOpen}
      />
    </div>
  );
};

export default OrderManagement;
