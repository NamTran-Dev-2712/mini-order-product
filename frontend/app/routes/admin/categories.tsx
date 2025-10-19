import CategoryManagement from "~/components/feature/admin/category/management/category.management";

export function meta() {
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
