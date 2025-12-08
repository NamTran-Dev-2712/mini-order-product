import { useState, useEffect } from "react";
import { Card, CardContent } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Label } from "~/components/ui/label";
import { Separator } from "~/components/ui/separator";
import {
  Search,
  X,
  SlidersHorizontal,
  PackageCheck,
  PackageX,
} from "lucide-react";
import { useCategories } from "~/hooks/react-query/use-category-query";
import { ProductStatus } from "~/types/entities/product.types";

interface ProductFilterProps {
  onFilterChange: (filters: {
    search: string;
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    status?: ProductStatus;
  }) => void;
  isLoading?: boolean;
}

const ProductFilter = ({ onFilterChange, isLoading }: ProductFilterProps) => {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<number | undefined>(undefined);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [stockStatus, setStockStatus] = useState<string>("all");
  const [isExpanded, setIsExpanded] = useState(false);

  // Fetch parent categories
  const { data: categoriesData, isLoading: isLoadingCategories } =
    useCategories({
      search: "",
      isActive: true,
      isParent: true,
      parentId: undefined,
    });

  useEffect(() => {
    const timer = setTimeout(() => {
      handleFilterApply();
    }, 500);

    return () => clearTimeout(timer);
  }, [search, categoryId, minPrice, maxPrice, stockStatus]);

  const handleFilterApply = () => {
    const filters: any = {
      search: search.trim(),
    };

    if (categoryId) {
      filters.categoryId = categoryId;
    }

    if (minPrice) {
      filters.minPrice = parseFloat(minPrice.replace(/\D/g, ""));
    }

    if (maxPrice) {
      filters.maxPrice = parseFloat(maxPrice.replace(/\D/g, ""));
    }

    if (stockStatus === "in-stock") {
      filters.status = ProductStatus.IN_STOCK;
    } else if (stockStatus === "out-of-stock") {
      filters.status = ProductStatus.OUT_OF_STOCK;
    }

    onFilterChange(filters);
  };

  const handleClearFilters = () => {
    setSearch("");
    setCategoryId(undefined);
    setMinPrice("");
    setMaxPrice("");
    setStockStatus("all");
    onFilterChange({
      search: "",
    });
  };

  const formatPriceInput = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (!numbers) return "";
    return new Intl.NumberFormat("vi-VN").format(parseInt(numbers));
  };

  const hasActiveFilters =
    search || categoryId || minPrice || maxPrice || stockStatus !== "all";

  return (
    <Card>
      <CardContent className="p-4 md:p-6">
        <div className="space-y-4">
          {/* Header with toggle button (mobile) */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
              <h3 className="font-semibold text-lg">Bộ lọc sản phẩm</h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "Thu gọn" : "Mở rộng"}
            </Button>
          </div>

          {/* Search */}
          <div className="space-y-2">
            <Label htmlFor="search">Tìm kiếm</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Tìm kiếm sản phẩm..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Expandable filters */}
          <div
            className={`space-y-4 ${isExpanded || "hidden md:block"} transition-all`}
          >
            <Separator />

            {/* Category Filter */}
            <div className="space-y-2">
              <Label htmlFor="category">Danh mục</Label>
              <Select
                value={categoryId?.toString()}
                onValueChange={(value) => {
                  setCategoryId(value === "all" ? undefined : parseInt(value));
                }}
                disabled={isLoading || isLoadingCategories}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Tất cả danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả danh mục</SelectItem>
                  {categoriesData?.categories?.map((category) => (
                    <SelectItem
                      key={category.id}
                      value={category.id.toString()}
                    >
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Range */}
            <div className="space-y-2">
              <Label>Khoảng giá</Label>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Input
                    placeholder="Giá thấp nhất"
                    value={minPrice}
                    onChange={(e) => {
                      const formatted = formatPriceInput(e.target.value);
                      setMinPrice(formatted);
                    }}
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-1">
                  <Input
                    placeholder="Giá cao nhất"
                    value={maxPrice}
                    onChange={(e) => {
                      const formatted = formatPriceInput(e.target.value);
                      setMaxPrice(formatted);
                    }}
                    disabled={isLoading}
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Nhập khoảng giá để lọc sản phẩm (VNĐ)
              </p>
            </div>

            {/* Stock Status */}
            <div className="space-y-2">
              <Label>Tình trạng kho</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant={stockStatus === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStockStatus("all")}
                  disabled={isLoading}
                  className="w-full"
                >
                  Tất cả
                </Button>
                <Button
                  variant={stockStatus === "in-stock" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStockStatus("in-stock")}
                  disabled={isLoading}
                  className="w-full"
                >
                  <PackageCheck className="h-4 w-4 mr-1" />
                  Còn hàng
                </Button>
                <Button
                  variant={
                    stockStatus === "out-of-stock" ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setStockStatus("out-of-stock")}
                  disabled={isLoading}
                  className="w-full"
                >
                  <PackageX className="h-4 w-4 mr-1" />
                  Hết hàng
                </Button>
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                onClick={handleFilterApply}
                disabled={isLoading}
                className="flex-1"
              >
                <Search className="h-4 w-4 mr-2" />
                Áp dụng
              </Button>
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  onClick={handleClearFilters}
                  disabled={isLoading}
                >
                  <X className="h-4 w-4 mr-2" />
                  Xóa bộ lọc
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductFilter;
