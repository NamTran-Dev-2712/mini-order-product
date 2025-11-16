import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "~/components/ui/dropdown-menu";
import { Search, ChevronDown, Plus, DollarSign } from "lucide-react";
import type { ProductFilters } from "~/types/entities/product.types";
import type { Category } from "~/types/entities/product.types";
import { useEffect, useMemo, useState } from "react";
import debounce from "lodash/debounce";
import { useNavigate } from "react-router";

interface ProductFilterProps {
  filters: ProductFilters;
  onFiltersChange: (filters: ProductFilters) => void;
  isLoading?: boolean;
}

const ProductFilter = ({
  filters,
  onFiltersChange,
  isLoading = false,
}: ProductFilterProps) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(false);
  const [localSearch, setLocalSearch] = useState(filters.search);
  const [localMinPrice, setLocalMinPrice] = useState(
    filters.minPrice?.toString() || "",
  );
  const [localMaxPrice, setLocalMaxPrice] = useState(
    filters.maxPrice?.toString() || "",
  );
  const navigate = useNavigate();

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        onFiltersChange({
          ...filters,
          search: value,
        });
      }, 500),
    [onFiltersChange, filters],
  );

  const debouncedPriceFilter = useMemo(
    () =>
      debounce((minPrice?: number, maxPrice?: number) => {
        onFiltersChange({
          ...filters,
          minPrice,
          maxPrice,
        });
      }, 500),
    [onFiltersChange, filters],
  );

  // cleanup debounce khi component unmount
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
      debouncedPriceFilter.cancel();
    };
  }, [debouncedSearch, debouncedPriceFilter]);

  // Mock categories data (since we don't have API yet)
  const fetchCategories = async () => {
    setIsCategoriesLoading(true);
    // Mock data for categories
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
    setCategories(mockCategories);
    setIsCategoriesLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearch(value);
    debouncedSearch(value);
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalMinPrice(value);
    const minPrice = value ? parseFloat(value) : undefined;
    debouncedPriceFilter(minPrice, filters.maxPrice);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalMaxPrice(value);
    const maxPrice = value ? parseFloat(value) : undefined;
    debouncedPriceFilter(filters.minPrice, maxPrice);
  };

  const handleStatusChange = (isActive: ProductFilters["isActive"] | null) => {
    onFiltersChange({
      ...filters,
      isActive: isActive === null ? undefined : isActive,
    });
  };

  const handleCategoryChange = (categoryId?: number) => {
    onFiltersChange({
      ...filters,
      categoryId,
    });
  };

  const handleStockChange = (inStock: ProductFilters["inStock"] | null) => {
    onFiltersChange({
      ...filters,
      inStock: inStock === null ? undefined : inStock,
    });
  };

  const getStatusLabel = (isActive: ProductFilters["isActive"]) => {
    switch (isActive) {
      case true:
        return "Hoạt động";
      case false:
        return "Không hoạt động";
      default:
        return "Tất cả trạng thái";
    }
  };

  const getCategoryLabel = () => {
    if (!filters.categoryId) return "Tất cả danh mục";
    const category = categories.find((cat) => cat.id === filters.categoryId);
    return category ? category.name : "Tất cả danh mục";
  };

  const getStockLabel = () => {
    switch (filters.inStock) {
      case true:
        return "Còn hàng";
      case false:
        return "Hết hàng";
      default:
        return "Tất cả tồn kho";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:gap-4">
          {/* Search Input */}
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm theo tên sản phẩm..."
              value={localSearch}
              onChange={handleSearchChange}
              className="pl-9"
              disabled={isLoading}
            />
          </div>

          {/* Status Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" disabled={isLoading}>
                {getStatusLabel(filters.isActive)}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Lọc theo trạng thái</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleStatusChange(null)}>
                Tất cả trạng thái
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleStatusChange(true)}>
                Hoạt động
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleStatusChange(false)}>
                Không hoạt động
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Category Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" disabled={isLoading}>
                {getCategoryLabel()}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="max-h-60 overflow-y-auto"
            >
              <DropdownMenuLabel>Lọc theo danh mục</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleCategoryChange(undefined)}>
                Tất cả danh mục
              </DropdownMenuItem>
              {!isCategoriesLoading &&
                categories.map((category) => (
                  <DropdownMenuItem
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                  >
                    {category.name}
                  </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Stock Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" disabled={isLoading}>
                {getStockLabel()}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Lọc theo tồn kho</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleStockChange(null)}>
                Tất cả tồn kho
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleStockChange(true)}>
                Còn hàng
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleStockChange(false)}>
                Hết hàng
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Add Product Button */}
        <Button
          onClick={() => navigate("/admin/products/create")}
          disabled={isLoading}
          className="sm:ml-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Thêm sản phẩm
        </Button>
      </div>

      {/* Price Range Filter */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Khoảng giá:</span>
        </div>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Giá tối thiểu"
            value={localMinPrice}
            onChange={handleMinPriceChange}
            className="w-32"
            type="number"
            min="0"
            disabled={isLoading}
          />
          <span className="text-muted-foreground">-</span>
          <Input
            placeholder="Giá tối đa"
            value={localMaxPrice}
            onChange={handleMaxPriceChange}
            className="w-32"
            type="number"
            min="0"
            disabled={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;
