import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "~/components/ui/table";
import { Skeleton } from "~/components/ui/skeleton";
import CategoryQuickStatistic from "./category.quick-statistic";
import CategoryFilter from "./category.filter";
import CategoryListItem from "./category.list-item";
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

const CategoryManagement = () => {
  // State management
  const [categories, setCategories] = useState<Category[]>([]);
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
      console.error("Failed to load categories:", error);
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
    // TODO: Open add category modal or navigate to add page
    console.log("Add category clicked");
  };

  const handleEditCategory = (category: Category) => {
    // TODO: Open edit modal or navigate to edit page
    console.log("Edit category:", category);
  };

  const handleDeleteCategory = (category: Category) => {
    // TODO: Open delete confirmation dialog
    console.log("Delete category:", category);
  };

  // Get parent categories for filter
  const parentCategories = mockCategories.filter((cat) => !cat.parentId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Category Management
        </h1>
        <p className="text-muted-foreground">
          Manage your product categories and their hierarchy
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
            <CardTitle>Categories</CardTitle>
          </CardHeader>
          <CardContent>
            {categories.length === 0 ? (
              <EmptyList
                icon={EmptyListIcons.category}
                title="No categories found"
                description="Get started by creating your first category."
                actionLabel={"Add Category"}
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
                        <TableHead>Name</TableHead>
                        <TableHead>Slug</TableHead>
                        <TableHead>Parent Category</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created At</TableHead>
                        <TableHead className="w-[70px]">Actions</TableHead>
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
    </div>
  );
};

export default CategoryManagement;
