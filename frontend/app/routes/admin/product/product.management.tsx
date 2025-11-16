import ProductManagement from "~/components/feature/admin/product/management/product.management";
import type { Route } from "./+types/product.management";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Product Management - Admin Panel" },
    {
      name: "description",
      content: "Manage product details and their hierarchy",
    },
  ];
}

export default function ProductManagementPage() {
  return <ProductManagement />;
}
