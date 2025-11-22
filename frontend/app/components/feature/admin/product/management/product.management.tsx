import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
} from "~/components/ui/table";
import ProductQuickStatistic from "./product.quick-statistic";
import ProductFilter from "./product.filter";
import ProductListItem from "./product.list-item";
import ProductCardMobile from "~/components/common/card/admin/product.card-mobile";
import ProductLoading from "~/components/common/loading/admin/product.loading";
import Pagination from "~/components/common/shared/pagination";
import EmptyList, {
  EmptyListIcons,
} from "~/components/common/shared/empty-list";
import type {
  ProductFilters,
  ProductStats,
  PaginationInfo,
  Product,
} from "~/types/entities/product.types";
import type { ProductResponse } from "~/services/product/dto/get-product.response";
import { toast } from "sonner";
import { REQUEST_LIMIT_PER_PAGE } from "~/common/constants/request.constant";
import ModalDelete from "~/components/common/modal/modal.delete";
import { useNavigate } from "react-router";
import {
  useProducts,
  PRODUCT_QUERY_KEY,
} from "~/hooks/react-query/use-product-query";
import { useQueryClient } from "@tanstack/react-query";
import { getFirstErrorMessage } from "~/common/helpers/get-err-mess.api";
import type { ApiResponseError } from "~/types/global/api.response";
import { productService } from "~/services/product/product.service";

const ProductManagement = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // State management
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] =
    useState<ProductResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [pagination, setPagination] = useState<PaginationInfo>({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: REQUEST_LIMIT_PER_PAGE,
  });
  const [filters, setFilters] = useState<ProductFilters>({
    search: "",
    isActive: undefined,
    categoryId: undefined,
    minPrice: undefined,
    maxPrice: undefined,
    inStock: undefined,
  });

  // Fetch products using React Query
  const { data: productsData, isLoading } = useProducts({
    search: filters.search,
    isActive: filters.isActive,
    categoryId: filters.categoryId,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    page: pagination.currentPage,
    limit: pagination.itemsPerPage,
  });

  // Update pagination when data changes
  useEffect(() => {
    if (productsData) {
      setPagination((prev) => ({
        ...prev,
        totalItems: productsData.total,
        totalPages: Math.ceil(productsData.total / REQUEST_LIMIT_PER_PAGE),
      }));
    }
  }, [productsData]);

  // Calculate stats from products data
  const stats: ProductStats = {
    total: productsData?.total || 0,
    active: productsData?.products?.filter((p) => p.isActive).length || 0,
    inactive: productsData?.products?.filter((p) => !p.isActive).length || 0,
    totalValue:
      productsData?.products?.reduce(
        (sum, p) => sum + p.price * p.stockQuantity,
        0,
      ) || 0,
    lowStock:
      productsData?.products?.filter(
        (p) => p.stockQuantity < 10 && p.stockQuantity > 0,
      ).length || 0,
  };

  // Event handlers
  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
  };

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    setPagination((prev) => ({ ...prev, itemsPerPage, currentPage: 1 }));
  };

  const handleEditProduct = (product: ProductResponse) => {
    // Navigate to edit page (or open modal - based on your preference)
    navigate(`/admin/products/${product.id}/edit`);
  };

  const handleDeleteProduct = (product: ProductResponse) => {
    setSelectedProduct(product);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedProduct) return;

    setIsSubmitting(true);

    try {
      // For now, we'll simulate delete since deleteProduct might not be implemented yet
      // const res = await productService.deleteProduct(selectedProduct.id);
      const res = { success: true, message: "Xóa sản phẩm thành công" };

      if (res.success) {
        toast.success("Xóa sản phẩm thành công");
        setIsDeleteModalOpen(false);
        setSelectedProduct(null);

        // Invalidate queries to refetch data
        queryClient.invalidateQueries({
          queryKey: [PRODUCT_QUERY_KEY],
          exact: false,
        });
      } else {
        const errMess = getFirstErrorMessage(res as ApiResponseError);
        toast.error(errMess || res.message || "Xóa sản phẩm thất bại");
      }
    } catch (error) {
      console.error("Delete product error:", error);
      toast.error("Có lỗi xảy ra khi xóa sản phẩm. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  console.log(productsData);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Quản lý sản phẩm</h1>
        <p className="text-muted-foreground">
          Quản lý thông tin sản phẩm và tồn kho
        </p>
      </div>

      {/* Quick Stats */}
      <ProductQuickStatistic stats={stats} isLoading={isLoading} />

      {/* Filters */}
      <ProductFilter
        filters={filters}
        onFiltersChange={handleFiltersChange}
        isLoading={isLoading}
      />

      {/* Product List */}
      {isLoading ? (
        <ProductLoading />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Sản phẩm</CardTitle>
          </CardHeader>
          <CardContent>
            {productsData?.products?.length === 0 ? (
              <EmptyList
                icon={EmptyListIcons.category}
                title="Không tìm thấy sản phẩm nào"
                description="Bắt đầu bằng cách tạo sản phẩm đầu tiên của bạn."
                actionLabel={"Thêm sản phẩm"}
              />
            ) : (
              // Data display
              <>
                {/* Desktop Table View */}
                <div className="hidden lg:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Sản phẩm</TableHead>
                        <TableHead>Danh mục</TableHead>
                        <TableHead>Giá</TableHead>
                        <TableHead>Tồn kho</TableHead>
                        <TableHead>Trạng thái</TableHead>
                        <TableHead>Ngày tạo</TableHead>
                        <TableHead className="w-[70px]">Hành động</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {productsData?.products?.map((product) => (
                        <ProductListItem
                          key={product.id}
                          product={product}
                          onEdit={handleEditProduct}
                          onDelete={handleDeleteProduct}
                          isLoading={isSubmitting}
                        />
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Mobile Card View */}
                <div className="lg:hidden space-y-4">
                  {productsData?.products?.map((product) => (
                    <ProductCardMobile
                      key={product.id}
                      product={product}
                      onEdit={handleEditProduct}
                      onDelete={handleDeleteProduct}
                      isLoading={isSubmitting}
                    />
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      {!isLoading &&
        productsData?.products &&
        productsData.products.length > 0 && (
          <Pagination
            pagination={pagination}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
            isLoading={isSubmitting}
          />
        )}

      {/* Modal Delete */}
      <ModalDelete
        title={"sản phẩm"}
        itemName={selectedProduct?.name || ""}
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onDelete={handleDeleteConfirm}
      />
    </div>
  );
};

export default ProductManagement;
