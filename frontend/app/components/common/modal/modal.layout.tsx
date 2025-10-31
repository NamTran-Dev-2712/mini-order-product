import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import * as React from "react";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
} from "~/components/ui/dialog";

interface ModalLayoutProps {
  header: string;
  description: string;
  isOpen: boolean;
  onClose: () => void;
  buttonTitle: string;
  buttonAction: () => void;
  children: React.ReactNode;
  isLoading?: boolean;
  extraFooterContent?: React.ReactNode;
}

const ModalLayout: React.FC<ModalLayoutProps> = ({
  isOpen,
  onClose,
  header,
  description,
  buttonTitle,
  buttonAction,
  children,
  isLoading = false,
  extraFooterContent,
}) => {
  const handleOpenChange = (open: boolean) => {
    if (!open && !isLoading) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{header}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="py-4">{children}</div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline" disabled={isLoading}>
              Hủy
            </Button>
          </DialogClose>
          {extraFooterContent}
          <Button type="button" onClick={buttonAction} disabled={isLoading}>
            {buttonTitle}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ModalLayout;
