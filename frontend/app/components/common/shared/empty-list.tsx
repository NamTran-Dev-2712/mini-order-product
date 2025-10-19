import React from "react";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { cn } from "~/lib/utils";
import {
  FolderOpen,
  Inbox,
  Package,
  Users,
  ShoppingCart,
  FileText,
  Tag,
  Settings,
  type LucideIcon,
} from "lucide-react";

interface EmptyListProps {
  /**
   * The icon to display in the empty state
   * @default Inbox
   */
  icon?: LucideIcon;

  /**
   * The title to display
   * @default "No items found"
   */
  title?: string;

  /**
   * The description to display
   * @default "There are no items to display at this time."
   */
  description?: string;

  /**
   * The label for the action button
   */
  actionLabel?: string;

  /**
   * The callback function when the action button is clicked
   */
  onAction?: () => void;

  /**
   * Additional CSS classes
   */
  className?: string;

  /**
   * Whether to show the animation
   * @default true
   */
  animate?: boolean;
}

// Predefined icon configurations for different entity types
export const EmptyListIcons = {
  category: FolderOpen,
  product: Package,
  user: Users,
  order: ShoppingCart,
  document: FileText,
  tag: Tag,
  settings: Settings,
  default: Inbox,
} as const;

const EmptyList = ({
  icon: Icon = EmptyListIcons.default,
  title = "No items found",
  description = "There are no items to display at this time.",
  actionLabel,
  onAction,
  className,
  animate = true,
}: EmptyListProps) => {
  return (
    <Card className={cn("w-full", className)}>
      <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
        <div
          className={cn(
            "mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted/50",
            animate && "animate-fade-in",
          )}
        >
          <Icon className="h-10 w-10 text-muted-foreground" />
        </div>

        <div className={cn("space-y-2", animate && "animate-fade-in-delay")}>
          <h3 className="text-lg font-semibold text-foreground md:text-xl">
            {title}
          </h3>
          <p className="max-w-md text-sm text-muted-foreground md:text-base">
            {description}
          </p>
        </div>

        {actionLabel && onAction && (
          <div className={cn("mt-6", animate && "animate-fade-in-delay-2")}>
            <Button onClick={onAction} className="gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              {actionLabel}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default EmptyList;
