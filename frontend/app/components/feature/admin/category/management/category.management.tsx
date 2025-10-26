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
  Category,
  CategoryFilters,
  CategoryStats,
  PaginationInfo,
} from "~/types/entities/category.types";
import type { CreateCategoryRequest } from "~/services/category/dto/create-category.request";
import { categoryService } from "~/services/category/category.service";
import { toast } from "sonner";
import { useCategories } from "~/hooks/react-query/use-category-query";

const CategoryManagement = () => {
  // State management
  const [categories, setCategories] = useState<Category[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [stats, setStats] = useState<CategoryStats>({
    total: 0,
    active: 0,
    inactive: 0,
  });
  const [pagination, setPagination] = useState<PaginationInfo>({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
  });
  const [filters, setFilters] = useState<CategoryFilters>({
    search: "",
    status: "all",
    parentId: undefined,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock data for demonstration
  const mockCategories: Category[] = [
    // {
    //   id: 1,
    //   name: "Electronics",
    //   slug: "electronics",
    //   description: "All electronic devices and gadgets",
    //   isActive: true,
    //   createAt: new Date("2024-01-15T10:30:00"),
    //   updateAt: new Date("2024-01-20T14:45:00"),
    //   childCategories: [
    //     {
    //       id: 2,
    //       name: "Smartphones",
    //       slug: "smartphones",
    //       description: "Mobile phones and accessories",
    //       isActive: true,
    //       createAt: new Date("2024-01-16T09:15:00"),
    //       parentId: 1,
    //     },
    //     {
    //       id: 3,
    //       name: "Laptops",
    //       slug: "laptops",
    //       description: "Portable computers and accessories",
    //       isActive: true,
    //       createAt: new Date("2024-01-17T11:20:00"),
    //       parentId: 1,
    //     },
    //   ],
    // },
    // {
    //   id: 4,
    //   name: "Clothing",
    //   slug: "clothing",
    //   description: "Fashion and apparel",
    //   isActive: true,
    //   createAt: new Date("2024-01-18T13:45:00"),
    // },
    // {
    //   id: 5,
    //   name: "Books",
    //   slug: "books",
    //   description: "Physical and digital books",
    //   isActive: false,
    //   createAt: new Date("2024-01-19T16:30:00"),
    // },
    // {
    //   id: 6,
    //   name: "Home & Garden",
    //   slug: "home-garden",
    //   description: "Home improvement and garden supplies",
    //   isActive: true,
    //   createAt: new Date("2024-01-20T10:15:00"),
    // },
  ];

  const { data: check, isLoading: isCategoriesLoading } = useCategories({
    isParent: false,
  });

  console.log(check);

  // Load data
  useEffect(() => {
    loadCategories();
  }, [filters, pagination.currentPage, pagination.itemsPerPage]);

  const loadCategories = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Filter mock data based on filters
      let filteredCategories = [...mockCategories];

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredCategories = filteredCategories.filter(
          (cat) =>
            cat.name.toLowerCase().includes(searchLower) ||
            cat.slug.toLowerCase().includes(searchLower),
        );
      }

      if (filters.status !== "all") {
        filteredCategories = filteredCategories.filter((cat) =>
          filters.status === "active" ? cat.isActive : !cat.isActive,
        );
      }

      if (filters.parentId) {
        filteredCategories = filteredCategories.filter(
          (cat) => cat.parentId === filters.parentId,
        );
      }

      // Calculate pagination
      const totalItems = filteredCategories.length;
      const totalPages = Math.ceil(totalItems / pagination.itemsPerPage);
      const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
      const endIndex = startIndex + pagination.itemsPerPage;
      const paginatedCategories = filteredCategories.slice(
        startIndex,
        endIndex,
      );

      // Calculate stats
      const activeCount = mockCategories.filter((cat) => cat.isActive).length;
      const inactiveCount = mockCategories.filter(
        (cat) => !cat.isActive,
      ).length;

      setCategories(paginatedCategories);
      setStats({
        total: mockCategories.length,
        active: activeCount,
        inactive: inactiveCount,
      });
      setPagination((prev) => ({
        ...prev,
        totalItems,
        totalPages,
      }));
    } catch (error) {
      console.error("Tải danh mục thất bại:", error);
    } finally {
      setIsLoading(false);
    }
  };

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

  const handleEditCategory = (category: Category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleDeleteCategory = (category: Category) => {
    // TODO: Open delete confirmation dialog
    console.log("Xóa danh mục:", category);
  };

  const handleModalSubmit = async (category: Partial<Category>) => {
    const req: CreateCategoryRequest = {
      name: category.name || "",
      description: category.description,
      parentId: category.parentId,
    };

    const res = await categoryService.createCategory(req);

    if (res.success && res.data) {
      toast.success("Tạo danh mục thành công");
      setIsModalOpen(false);
    } else {
      toast.error("Tạo danh mục thất bại");
    }
  };

  // Get parent categories for filter
  const parentCategories = mockCategories.filter((cat) => !cat.parentId);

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
      <CategoryQuickStatistic stats={stats} isLoading={isLoading} />

      {/* Filters */}
      <CategoryFilter
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onAddCategory={handleAddCategory}
        parentCategories={parentCategories}
        isLoading={isLoading}
      />

      {/* Category List */}
      {isLoading ? (
        <CategoryLoading />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Danh mục</CardTitle>
          </CardHeader>
          <CardContent>
            {categories.length === 0 ? (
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
                        <TableHead>Danh mục cha</TableHead>
                        <TableHead>Mô tả</TableHead>
                        <TableHead>Trạng thái</TableHead>
                        <TableHead>Ngày tạo</TableHead>
                        <TableHead className="w-[70px]">Hành động</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categories.map((category) => (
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
                  {categories.map((category) => (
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
      {!isLoading && categories.length > 0 && (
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
        parentCategories={parentCategories}
      />
    </div>
  );
};

export default CategoryManagement;
