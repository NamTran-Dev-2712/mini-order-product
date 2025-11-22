import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
} from "~/components/ui/table";
import CategoryQuickStatistic from "./category.quick-statistic";
import CategoryFilter from "./category.filter";
import CategoryListItem from "./category.list-item";
import CategoryModal from "./category.modal";
import CategoryCardMobile from "~/components/common/card/admin/category.card-mobile";
import CategoryLoading from "~/components/common/loading/admin/category.loading";
import Pagination from "~/components/common/shared/pagination";
import EmptyList, {
  EmptyListIcons,
} from "~/components/common/shared/empty-list";
import type {
  CategoryFilters,
  CategoryStats,
  PaginationInfo,
} from "~/types/entities/category.types";
import type { CreateCategoryRequest } from "~/services/category/dto/create-category.request";
import { categoryService } from "~/services/category/category.service";
import { toast } from "sonner";
import {
  CATEGORY_QUERY_KEY,
  useCategories,
} from "~/hooks/react-query/use-category-query";
import type { CategoryResponse } from "~/services/category/dto/get-category.response";
import { REQUEST_LIMIT_PER_PAGE } from "~/common/constants/request.constant";
import { useQueryClient } from "@tanstack/react-query";
import { getFirstErrorMessage } from "~/common/helpers/get-err-mess.api";
import type { ApiResponseError } from "~/types/global/api.response";
import ModalDelete from "~/components/common/modal/modal.delete";
import type { UpdateCategoryRequest } from "~/services/category/dto/update-category.request";

const CategoryManagement = () => {
  // State management
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryResponse | null>(null);
  const [stats, setStats] = useState<CategoryStats>({
    total: 0,
    active: 0,
    inactive: 0,
  });
  const [pagination, setPagination] = useState<PaginationInfo>({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: REQUEST_LIMIT_PER_PAGE,
  });
  const [filters, setFilters] = useState<CategoryFilters>({
    search: "",
    isActive: undefined,
    parentId: undefined,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const queryClient = useQueryClient();

  // fetch categories
  const { data: categories, isLoading: isCategoriesLoading } = useCategories({
    isParent: false,
    page: pagination.currentPage,
    limit: pagination.itemsPerPage,
    search: filters.search,
    isActive: filters.isActive,
    parentId: filters.parentId,
  });

  useEffect(() => {
    if (!isCategoriesLoading) {
      setPagination((prev) => ({
        ...prev,
        totalItems: categories?.total || 0,
        totalPages: Math.ceil(
          (categories?.total || 0) / REQUEST_LIMIT_PER_PAGE,
        ),
      }));
    }
  }, [isCategoriesLoading, categories]);

  // Event handlers
  const handleFiltersChange = (newFilters: CategoryFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
  };

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    setPagination((prev) => ({ ...prev, itemsPerPage, currentPage: 1 }));
  };

  const handleAddCategory = () => {
    setSelectedCategory(null);
    setIsModalOpen(true);
  };

  const handleEditCategory = (category: CategoryResponse) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleDeleteCategory = (category: CategoryResponse) => {
    setSelectedCategory(category);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedCategory) return;

    const res = await categoryService.deleteCategory(selectedCategory.id);

    if (res.success) {
      toast.success("Xóa danh mục thành công");
      queryClient.invalidateQueries({
        queryKey: [CATEGORY_QUERY_KEY],
        exact: false,
      });
      setIsDeleteModalOpen(false);
      setSelectedCategory(null);
    } else {
      const errMess = getFirstErrorMessage(res as ApiResponseError);
      toast.error(errMess || res.message || "Xóa danh mục thất bại");
    }
  };

  const handleModalSubmit = async (
    category: Partial<CategoryResponse>,
  ): Promise<boolean> => {
    const baseReq = {
      name: category.name || "",
      slug: category.slug || "",
      description: category.description || "",
      parentId: category.parentId || undefined,
    };

    const createReq: CreateCategoryRequest = {
      ...baseReq,
    };

    const updateReq: UpdateCategoryRequest = {
      ...baseReq,
      id: category.id || 0,
      isActive: category.isActive || false,
    };

    const res = selectedCategory
      ? await categoryService.updateCategory(updateReq)
      : await categoryService.createCategory(createReq);

    if (res.success && res.data) {
      toast.success(
        selectedCategory
          ? "Cập nhật danh mục thành công"
          : "Tạo danh mục thành công",
      );
      setIsModalOpen(false);

      queryClient.invalidateQueries({
        queryKey: [CATEGORY_QUERY_KEY],
        exact: false,
      });

      return true;
    } else {
      const errMess = getFirstErrorMessage(res as ApiResponseError);

      if (selectedCategory) {
        toast.error(errMess || res.message || "Cập nhật danh mục thất bại");
      } else {
        toast.error(errMess || res.message || "Tạo danh mục thất bại");
      }

      return false;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Quản lý danh mục</h1>
        <p className="text-muted-foreground">
          Quản lý danh mục sản phẩm và hệ thống phân cấp của chúng
        </p>
      </div>

      {/* Quick Stats */}
      <CategoryQuickStatistic stats={stats} isLoading={isCategoriesLoading} />

      {/* Filters */}
      <CategoryFilter
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onAddCategory={handleAddCategory}
        isLoading={isCategoriesLoading}
      />

      {/* Category List */}
      {isCategoriesLoading ? (
        <CategoryLoading />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Danh mục</CardTitle>
          </CardHeader>
          <CardContent>
            {categories?.categories.length === 0 ? (
              <EmptyList
                icon={EmptyListIcons.category}
                title="Không tìm thấy danh mục nào"
                description="Bắt đầu bằng cách tạo danh mục đầu tiên của bạn."
                actionLabel={"Thêm danh mục"}
                onAction={handleAddCategory}
              />
            ) : (
              // Data display
              <>
                {/* Desktop Table View */}
                <div className="hidden lg:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Tên</TableHead>
                        <TableHead>Đường dẫn</TableHead>
                        {/* <TableHead>Danh mục cha</TableHead> */}
                        <TableHead>Mô tả</TableHead>
                        <TableHead>Trạng thái</TableHead>
                        <TableHead>Ngày tạo</TableHead>
                        <TableHead className="w-[70px]">Hành động</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categories?.categories.map((category) => (
                        <CategoryListItem
                          key={category.id}
                          category={category}
                          onEdit={handleEditCategory}
                          onDelete={handleDeleteCategory}
                          isLoading={isSubmitting}
                        />
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Mobile Card View */}
                <div className="lg:hidden space-y-4">
                  {categories?.categories.map((category) => (
                    <CategoryCardMobile
                      key={category.id}
                      category={category}
                      onEdit={handleEditCategory}
                      onDelete={handleDeleteCategory}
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
      {!isCategoriesLoading &&
        categories?.categories &&
        categories?.categories.length > 0 && (
          <Pagination
            pagination={pagination}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
            isLoading={isSubmitting}
          />
        )}

      {/* Modal */}
      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        category={selectedCategory}
      />

      {/* Modal Delete */}
      <ModalDelete
        title={"danh mục"}
        itemName={selectedCategory?.name || ""}
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onDelete={handleDeleteConfirm}
      />
    </div>
  );
};

export default CategoryManagement;
