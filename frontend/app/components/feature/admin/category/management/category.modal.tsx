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
import ModalLayout from "~/components/common/modal/modal.layout";
import type { Category } from "~/types/entities/category.types";

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (category: Partial<Category>) => void;
  category?: Category | null;
  parentCategories: Category[];
}

const CategoryModal = ({
  isOpen,
  onClose,
  onSubmit,
  category,
  parentCategories,
}: CategoryModalProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [parentId, setParentId] = useState<number | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (category) {
      setName(category.name);
      setDescription(category.description || "");
      setParentId(category.parentId);
    } else {
      setName("");
      setDescription("");
      setParentId(undefined);
    }
  }, [category]);

  const handleSubmit = () => {
    setIsLoading(true);
    onSubmit({
      id: category?.id,
      name,
      description,
      parentId,
    });
    setIsLoading(false);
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
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Tên danh mục</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ví dụ: Đồ điện tử"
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
      </div>
    </ModalLayout>
  );
};

export default CategoryModal;
