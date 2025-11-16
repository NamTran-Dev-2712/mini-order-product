import CategoryManagement from "~/components/feature/admin/category/management/category.management";
import type { Route } from "./+types/categories";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Category Management - Admin Panel" },
    {
      name: "description",
      content: "Manage product categories and their hierarchy",
    },
  ];
}

export default function CategoriesPage() {
  return <CategoryManagement />;
}
