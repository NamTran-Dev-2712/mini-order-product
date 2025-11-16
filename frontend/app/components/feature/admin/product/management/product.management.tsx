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
  Category,
} from "~/types/entities/product.types";
import { toast } from "sonner";
import { REQUEST_LIMIT_PER_PAGE } from "~/common/constants/request.constant";
import ModalDelete from "~/components/common/modal/modal.delete";
import { useNavigate } from "react-router";

const ProductManagement = () => {
  // State management
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [stats, setStats] = useState<ProductStats>({
    total: 0,
    active: 0,
    inactive: 0,
    totalValue: 0,
    lowStock: 0,
  });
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock categories
  const mockCategories: Category[] = [
    {
      id: 1,
      name: "Điện thoại",
      slug: "dien-thoai",
      isActive: true,
      createAt: new Date(),
    },
    {
      id: 2,
      name: "Laptop",
      slug: "laptop",
      isActive: true,
      createAt: new Date(),
    },
    {
      id: 3,
      name: "Phụ kiện",
      slug: "phu-kien",
      isActive: true,
      createAt: new Date(),
    },
    {
      id: 4,
      name: "Đồng hồ",
      slug: "dong-ho",
      isActive: false,
      createAt: new Date(),
    },
  ];

  // Mock products data
  const generateMockProducts = (): Product[] => {
    return [
      {
        id: 1,
        categoryId: 1,
        name: "iPhone 15 Pro Max",
        slug: "iphone-15-pro-max",
        description:
          "iPhone 15 Pro Max với chip A17 Pro, titanium và camera cải tiến",
        image:
          "https://res.cloudinary.com/dly8bmumo/image/upload/v1751987660/avatars/kfeoze23nyuzjvahfhrn.jpg",
        price: 32990000,
        stockQuantity: 5,
        isActive: true,
        createAt: new Date("2024-01-15"),
        category: mockCategories[0],
      },
      {
        id: 2,
        categoryId: 1,
        name: "Samsung Galaxy S24 Ultra",
        slug: "samsung-galaxy-s24-ultra",
        description: "Samsung Galaxy S24 Ultra với camera 200MP và S Pen",
        image:
          "https://res.cloudinary.com/dly8bmumo/image/upload/v1751987660/avatars/kfeoze23nyuzjvahfhrn.jpg",
        price: 28990000,
        stockQuantity: 15,
        isActive: true,
        createAt: new Date("2024-02-20"),
        category: mockCategories[0],
      },
      {
        id: 3,
        categoryId: 2,
        name: "MacBook Pro 14-inch",
        slug: "macbook-pro-14-inch",
        description: "MacBook Pro 14-inch với chip M3 Pro",
        image:
          "https://res.cloudinary.com/dly8bmumo/image/upload/v1751987660/avatars/kfeoze23nyuzjvahfhrn.jpg",
        price: 49990000,
        stockQuantity: 8,
        isActive: true,
        createAt: new Date("2024-03-10"),
        category: mockCategories[1],
      },
      {
        id: 4,
        categoryId: 2,
        name: "Dell XPS 15",
        slug: "dell-xps-15",
        description: "Dell XPS 15 với Intel Core i9 và OLED display",
        image:
          "https://res.cloudinary.com/dly8bmumo/image/upload/v1751987660/avatars/kfeoze23nyuzjvahfhrn.jpg",
        price: 35990000,
        stockQuantity: 0,
        isActive: false,
        createAt: new Date("2024-01-25"),
        category: mockCategories[1],
      },
      {
        id: 5,
        categoryId: 3,
        name: "AirPods Pro 2",
        slug: "airpods-pro-2",
        description: "AirPods Pro thế hệ thứ hai với Adaptive Audio",
        image:
          "https://res.cloudinary.com/dly8bmumo/image/upload/v1751987660/avatars/kfeoze23nyuzjvahfhrn.jpg",
        price: 6990000,
        stockQuantity: 25,
        isActive: true,
        createAt: new Date("2024-02-15"),
        category: mockCategories[2],
      },
      {
        id: 6,
        categoryId: 3,
        name: "Magic Mouse",
        slug: "magic-mouse",
        description: "Apple Magic Mouse với Multi-Touch surface",
        image:
          "https://res.cloudinary.com/dly8bmumo/image/upload/v1751987660/avatars/kfeoze23nyuzjvahfhrn.jpg",
        price: 2990000,
        stockQuantity: 3,
        isActive: true,
        createAt: new Date("2024-03-05"),
        category: mockCategories[2],
      },
      {
        id: 7,
        categoryId: 4,
        name: "Apple Watch Series 9",
        slug: "apple-watch-series-9",
        description: "Apple Watch Series 9 với chip S9",
        image:
          "https://res.cloudinary.com/dly8bmumo/image/upload/v1751987660/avatars/kfeoze23nyuzjvahfhrn.jpg",
        price: 12990000,
        stockQuantity: 12,
        isActive: true,
        createAt: new Date("2024-01-30"),
        category: mockCategories[3],
      },
      {
        id: 8,
        categoryId: 4,
        name: "Samsung Galaxy Watch 6",
        slug: "samsung-galaxy-watch-6",
        description: "Samsung Galaxy Watch 6 với body temperature sensor",
        image:
          "https://res.cloudinary.com/dly8bmumo/image/upload/v1751987660/avatars/kfeoze23nyuzjvahfhrn.jpg",
        price: 8990000,
        stockQuantity: 7,
        isActive: false,
        createAt: new Date("2024-02-28"),
        category: mockCategories[3],
      },
    ];
  };

  // Filter products based on filters
  const getFilteredProducts = (allProducts: Product[]): Product[] => {
    return allProducts.filter((product) => {
      // Search filter
      if (
        filters.search &&
        !product.name.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }

      // Status filter
      if (
        filters.isActive !== undefined &&
        product.isActive !== filters.isActive
      ) {
        return false;
      }

      // Category filter
      if (filters.categoryId && product.categoryId !== filters.categoryId) {
        return false;
      }

      // Price range filter
      if (filters.minPrice && product.price < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice && product.price > filters.maxPrice) {
        return false;
      }

      // Stock filter
      if (filters.inStock !== undefined) {
        const hasStock = product.stockQuantity > 0;
        if (filters.inStock && !hasStock) return false;
        if (!filters.inStock && hasStock) return false;
      }

      return true;
    });
  };

  // Calculate stats
  const calculateStats = (allProducts: Product[]): ProductStats => {
    const active = allProducts.filter((p) => p.isActive).length;
    const inactive = allProducts.filter((p) => !p.isActive).length;
    const totalValue = allProducts.reduce(
      (sum, p) => sum + p.price * p.stockQuantity,
      0,
    );
    const lowStock = allProducts.filter(
      (p) => p.stockQuantity < 10 && p.stockQuantity > 0,
    ).length;

    return {
      total: allProducts.length,
      active,
      inactive,
      totalValue,
      lowStock,
    };
  };

  // Simulate data fetching
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const allProducts = generateMockProducts();
      const filteredProducts = getFilteredProducts(allProducts);

      // Apply pagination
      const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
      const endIndex = startIndex + pagination.itemsPerPage;
      const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

      setProducts(paginatedProducts);
      setStats(calculateStats(allProducts));
      setPagination((prev) => ({
        ...prev,
        totalItems: filteredProducts.length,
        totalPages: Math.ceil(filteredProducts.length / REQUEST_LIMIT_PER_PAGE),
      }));

      setIsLoading(false);
    };

    fetchData();
  }, [filters, pagination.currentPage]);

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

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedProduct) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Xóa sản phẩm thành công");
    setIsDeleteModalOpen(false);
    setSelectedProduct(null);
    setIsSubmitting(false);

    // Refresh data
    const allProducts = generateMockProducts();
    const filteredProducts = getFilteredProducts(allProducts);
    const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
    const endIndex = startIndex + pagination.itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    setProducts(paginatedProducts);
    setStats(calculateStats(allProducts));
  };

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
            {products.length === 0 ? (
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
                      {products.map((product) => (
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
                  {products.map((product) => (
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
      {!isLoading && products.length > 0 && (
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
