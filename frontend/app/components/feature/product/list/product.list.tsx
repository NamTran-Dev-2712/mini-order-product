import { useState, useEffect } from "react";
import { Card, CardContent } from "~/components/ui/card";
import ProductFilter from "./product.filter";
import ProductListItem from "./product.list-item";
import EmptyListProduct from "~/components/common/shared/empty-list.product";
import Pagination from "~/components/common/shared/pagination";
import CardItemLoading from "~/components/common/loading/card-item.loading";
import { useProducts } from "~/hooks/react-query/use-product-query";
import type { PaginationInfo } from "~/types/entities/product.types";
import { ProductStatus } from "~/types/entities/product.types";
import { toast } from "sonner";
import type { ProductResponse } from "~/services/product/dto/get-product.response";
import { Package } from "lucide-react";
import { REQUEST_LIMIT_PER_PAGE } from "~/common/constants/request.constant";

const ProductList = () => {
  const [filters, setFilters] = useState<{
    search: string;
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    status?: ProductStatus;
  }>({
    search: "",
    categoryId: undefined,
    minPrice: undefined,
    maxPrice: undefined,
    status: undefined,
  });

  const [pagination, setPagination] = useState<PaginationInfo>({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: REQUEST_LIMIT_PER_PAGE,
  });

  // Fetch products with filters
  const { data: productsData, isLoading } = useProducts({
    search: filters.search,
    isActive: true, // Only show active products to customers
    categoryId: filters.categoryId,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    status: filters.status,
    page: pagination.currentPage,
    limit: pagination.itemsPerPage,
  });

  // Update pagination when data changes
  useEffect(() => {
    if (productsData) {
      setPagination((prev) => ({
        ...prev,
        totalItems: productsData.total,
        totalPages: Math.ceil(productsData.total / pagination.itemsPerPage),
      }));
    }
  }, [productsData, pagination.itemsPerPage]);

  const handleFilterChange = (newFilters: {
    search: string;
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    status?: ProductStatus;
  }) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    setPagination((prev) => ({ ...prev, itemsPerPage, currentPage: 1 }));
  };

  const handleAddToCart = (product: ProductResponse) => {
    // TODO: Implement add to cart functionality
    toast.success(`Đã thêm "${product.name}" vào giỏ hàng`, {
      description: `Số lượng: 1`,
    });
  };

  const handleViewDetail = (product: ProductResponse) => {
    // Navigation is handled by Link in ProductCard
    console.log("View detail:", product.slug);
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      categoryId: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      status: undefined,
    });
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 lg:py-10 space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Sản phẩm
        </h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Khám phá bộ sưu tập sản phẩm chất lượng cao của chúng tôi
        </p>
      </div>

      {/* Filter Section */}
      <ProductFilter
        onFilterChange={handleFilterChange}
        isLoading={isLoading}
      />

      {/* Products Stats */}
      {!isLoading && productsData && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Package className="h-4 w-4" />
          <span>
            Hiển thị{" "}
            <span className="font-medium text-foreground">
              {productsData.products?.length || 0}
            </span>{" "}
            trong tổng số{" "}
            <span className="font-medium text-foreground">
              {productsData.total}
            </span>{" "}
            sản phẩm
          </span>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <CardItemLoading
              key={index}
              showIcon={false}
              showTitle={false}
              showDescription={true}
              showFooter={true}
              showAvatar={false}
              lines={3}
            />
          ))}
        </div>
      )}

      {/* Products List */}
      {!isLoading && productsData && productsData.products?.length > 0 && (
        <ProductListItem
          products={productsData.products}
          onAddToCart={handleAddToCart}
          onViewDetail={handleViewDetail}
        />
      )}

      {/* Empty State */}
      {!isLoading && productsData && productsData.products?.length === 0 && (
        <Card>
          <CardContent className="p-0">
            <EmptyListProduct
              title="Không tìm thấy sản phẩm nào"
              description="Thử điều chỉnh bộ lọc hoặc tìm kiếm với từ khóa khác để tìm sản phẩm bạn cần"
              showAction={Boolean(
                filters.search ||
                  filters.categoryId ||
                  filters.minPrice ||
                  filters.maxPrice ||
                  filters.status !== undefined,
              )}
              onAction={handleClearFilters}
              actionLabel="Xóa tất cả bộ lọc"
            />
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      {!isLoading &&
        productsData &&
        productsData.products &&
        productsData.products.length > 0 && (
          <Pagination
            pagination={pagination}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
            isLoading={isLoading}
          />
        )}
    </div>
  );
};

export default ProductList;
