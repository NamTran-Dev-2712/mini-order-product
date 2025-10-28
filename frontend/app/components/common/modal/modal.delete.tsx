import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "~/components/ui/alert-dialog";

interface ModalDeleteProps {
  title: string;
  itemName: string;
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
  description?: string;
}

const ModalDelete = ({
  title,
  itemName,
  isOpen,
  onClose,
  onDelete,
  description = "Hành động này không thể hoàn tác. Bạn có chắc chắn muốn xóa mục này?",
}: ModalDeleteProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>Xóa {title}</AlertDialogTitle>
          <AlertDialogDescription>
            Bạn có chắc chắn muốn xóa {title}{" "}
            <span className="font-semibold text-red-500">{itemName}</span>?
            <br />
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Hủy</AlertDialogCancel>
          <AlertDialogAction
            onClick={onDelete}
            className="bg-red-600 hover:bg-red-700"
            disabled={isDeleting}
          >
            Xóa vĩnh viễn
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ModalDelete;
