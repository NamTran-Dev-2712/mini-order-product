import { useState, useEffect } from "react";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Button } from "~/components/ui/button";
import ModalLayout from "~/components/common/modal/modal.layout";
import type { CategoryResponse } from "~/services/category/dto/get-category.response";
import { categoryService } from "~/services/category/category.service";
import { Loader, Power, PowerOff } from "lucide-react";
import { generateSlug } from "~/common/helpers/generate-slug.helper";

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (category: Partial<CategoryResponse>) => Promise<boolean>;
  category?: CategoryResponse | null;
}

const CategoryModal = ({
  isOpen,
  onClose,
  onSubmit,
  category,
}: CategoryModalProps) => {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [parentId, setParentId] = useState<number | undefined>(undefined);
  const [isActive, setIsActive] = useState(false);
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isStatusLoading, setIsStatusLoading] = useState(false);
  const [isParentLoading, setIsParentLoading] = useState(false);
  const [parentCategories, setParentCategories] = useState<CategoryResponse[]>(
    [],
  );

  // fetch parent categories
  const fetchParentCategories = async () => {
    setIsParentLoading(true);
    const res = await categoryService.getParentCategory();
    if (res.success) {
      setParentCategories(res.data?.categories || []);
    }
    setIsParentLoading(false);
  };

  useEffect(() => {
    fetchParentCategories();
  }, []);

  useEffect(() => {
    if (category) {
      setName(category.name);
      setSlug(category.slug || "");
      setDescription(category.description || "");
      setParentId(category.parentId);
      setIsActive(category.isActive);
    } else {
      setName("");
      setSlug("");
      setDescription("");
      setParentId(undefined);
    }
  }, [category]);

  // Handle name change to auto-generate slug
  const handleNameChange = (value: string) => {
    setName(value);

    // Only auto-generate slug if user hasn't manually edited it
    if (!isSlugManuallyEdited) {
      setSlug(generateSlug(value));
    }
  };

  // Handle slug change to track manual editing
  const handleSlugChange = (value: string) => {
    setSlug(value);
    // If user clears slug field, reset the manual edit flag
    if (!value.trim()) {
      setIsSlugManuallyEdited(false);
    } else {
      setIsSlugManuallyEdited(true);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    const result = await onSubmit({
      id: category?.id,
      name,
      slug,
      description,
      parentId,
      isActive: category ? isActive : false, // Only include isActive for updates
    });
    if (result && !parentId) {
      fetchParentCategories();
    }
    if (!category) {
      // Reset form only for new category creation
      setName("");
      setSlug("");
      setDescription("");
      setParentId(undefined);
      setIsActive(false);
      setIsSlugManuallyEdited(false);
    }
    setIsLoading(false);
  };

  const handleStatusToggle = async () => {
    if (!category) return;

    setIsStatusLoading(true);

    const result = await onSubmit({
      ...category,
      id: category.id,
      isActive: !isActive,
    });
    if (result) {
      setIsActive(!isActive);
    }
    setIsStatusLoading(false);
  };

  const modalTitle = category ? "Chỉnh sửa danh mục" : "Tạo danh mục mới";
  const modalDescription = category
    ? "Chỉnh sửa thông tin chi tiết của danh mục."
    : "Điền thông tin để tạo một danh mục mới.";
  const buttonTitle = category ? "Lưu thay đổi" : "Tạo";

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      header={modalTitle}
      description={modalDescription}
      buttonTitle={buttonTitle}
      buttonAction={handleSubmit}
      isLoading={isLoading}
      extraFooterContent={
        category && (
          <Button
            type="button"
            variant={isActive ? "destructive" : "default"}
            onClick={handleStatusToggle}
            disabled={isStatusLoading || isLoading}
            className="flex items-center gap-2"
          >
            {isStatusLoading ? (
              <Loader className="w-4 h-4 animate-spin" />
            ) : isActive ? (
              <PowerOff className="w-4 h-4" />
            ) : (
              <Power className="w-4 h-4" />
            )}
            {isActive ? "Vô hiệu hóa" : "Kích hoạt"}
          </Button>
        )
      }
    >
      {isParentLoading ? (
        <Loader className="w-4 h-4" />
      ) : (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Tên danh mục</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Ví dụ: Đồ điện tử"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="slug">Đường dẫn (Slug)</Label>
            <Input
              id="slug"
              value={slug}
              onChange={(e) => handleSlugChange(e.target.value)}
              placeholder="do-dien-tu"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Mô tả</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả ngắn về danh mục..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="parent">Danh mục cha</Label>
            <Select
              value={parentId?.toString()}
              onValueChange={(value: string) => setParentId(Number(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn danh mục cha (tùy chọn)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="null">Không có</SelectItem>
                {parentCategories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id.toString()}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {category && (
            <div className="space-y-2">
              <Label>Trạng thái hoạt động</Label>
              <div className="flex items-center space-x-3 p-3 border rounded-md">
                <div
                  className={`w-3 h-3 rounded-full ${isActive ? "bg-green-500" : "bg-red-500"}`}
                />
                <span className="text-sm font-medium">
                  {isActive ? "Đang hoạt động" : "Đã vô hiệu hóa"}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </ModalLayout>
  );
};

export default CategoryModal;
