import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import type { CategoryResponse } from "~/services/category/dto/get-category.response";
import { Trash2, SquarePen, EllipsisVertical } from "lucide-react";

interface CategoryListItemProps {
  category: CategoryResponse;
  onEdit: (category: CategoryResponse) => void;
  onDelete: (category: CategoryResponse) => void;
  isLoading?: boolean;
}

const CategoryListItem = ({
  category,
  onEdit,
  onDelete,
  isLoading = false,
}: CategoryListItemProps) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  };

  const handleEdit = () => {
    onEdit(category);
  };

  const handleDelete = () => {
    onDelete(category);
  };

  return (
    <tr className="hover:bg-muted/50 transition-colors">
      {/* Name */}
      <td className="p-2 align-middle">
        <div className="font-medium">{category.name}</div>
      </td>

      {/* Slug */}
      <td className="p-2 align-middle">
        <code className="rounded bg-muted px-1 py-0.5 text-xs">
          {category.slug}
        </code>
      </td>

      {/* Parent Category */}
      {/* <td className="p-2 align-middle">
        <span className="text-muted-foreground">
          {category.parent?.name || (
            <span className="text-muted-foreground/50">—</span>
          )}
        </span>
      </td> */}

      {/* Description */}
      <td className="p-2 align-middle">
        <div className="max-w-xs truncate text-sm text-muted-foreground">
          {category.description || (
            <span className="text-muted-foreground/50">Không có mô tả</span>
          )}
        </div>
      </td>

      {/* Status */}
      <td className="p-2 align-middle">
        <Badge
          variant={category.isActive ? "default" : "secondary"}
          className={
            category.isActive
              ? "bg-green-500 hover:bg-green-600"
              : "bg-gray-100 text-gray-600"
          }
        >
          {category.isActive ? "Hoạt động" : "Không hoạt động"}
        </Badge>
      </td>

      {/* Created At */}
      <td className="p-2 align-middle">
        <div className="text-sm text-muted-foreground">
          {formatDate(category.createdAt)}
        </div>
      </td>

      {/* Actions */}
      <td className="p-2 align-middle">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              disabled={isLoading}
              className="h-8 w-8 p-0"
            >
              <EllipsisVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleEdit}>
              <SquarePen className="mr-2 h-4 w-4" />
              Chỉnh sửa
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={handleDelete}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Xóa
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );
};

export default CategoryListItem;
