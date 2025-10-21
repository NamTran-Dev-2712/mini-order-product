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
import { Search, ChevronDown, Plus } from "lucide-react";
import type {
  CategoryFilters,
  Category,
} from "~/types/entities/category.types";

interface CategoryFilterProps {
  filters: CategoryFilters;
  onFiltersChange: (filters: CategoryFilters) => void;
  onAddCategory: () => void;
  parentCategories?: Category[];
  isLoading?: boolean;
}

const CategoryFilter = ({
  filters,
  onFiltersChange,
  onAddCategory,
  parentCategories = [],
  isLoading = false,
}: CategoryFilterProps) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({
      ...filters,
      search: e.target.value,
    });
  };

  const handleStatusChange = (status: CategoryFilters["status"]) => {
    onFiltersChange({
      ...filters,
      status,
    });
  };

  const handleParentChange = (parentId?: number) => {
    onFiltersChange({
      ...filters,
      parentId,
    });
  };

  const getStatusLabel = (status: CategoryFilters["status"]) => {
    switch (status) {
      case "active":
        return "Hoạt động";
      case "inactive":
        return "Không hoạt động";
      default:
        return "Tất cả trạng thái";
    }
  };

  const getParentLabel = () => {
    if (!filters.parentId) return "Tất cả danh mục";
    const parent = parentCategories.find((cat) => cat.id === filters.parentId);
    return parent ? parent.name : "Tất cả danh mục";
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:gap-4">
        {/* Search Input */}
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm theo tên hoặc slug..."
            value={filters.search}
            onChange={handleSearchChange}
            className="pl-9"
            disabled={isLoading}
          />
        </div>

        {/* Status Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" disabled={isLoading}>
              {getStatusLabel(filters.status)}
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>Lọc theo trạng thái</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => handleStatusChange("all")}>
              Tất cả trạng thái
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange("active")}>
              Hoạt động
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange("inactive")}>
              Không hoạt động
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Parent Category Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" disabled={isLoading}>
              {getParentLabel()}
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="max-h-60 overflow-y-auto"
          >
            <DropdownMenuLabel>Lọc theo danh mục cha</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => handleParentChange(undefined)}>
              Tất cả danh mục
            </DropdownMenuItem>
            {parentCategories.map((category) => (
              <DropdownMenuItem
                key={category.id}
                onClick={() => handleParentChange(category.id)}
              >
                {category.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Add Category Button */}
      <Button
        onClick={onAddCategory}
        disabled={isLoading}
        className="sm:ml-auto"
      >
        <Plus className="mr-2 h-4 w-4" />
        Thêm danh mục
      </Button>
    </div>
  );
};

export default CategoryFilter;
