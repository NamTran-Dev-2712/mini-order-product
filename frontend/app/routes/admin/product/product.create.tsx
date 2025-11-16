import ProductCreate from "~/components/feature/admin/product/create/product.create";
import type { Route } from "./+types/product.create";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Product Create - Admin Panel" },
    {
      name: "description",
      content: "Create product details and their hierarchy",
    },
  ];
}

export default function ProductCreatePage() {
  return <ProductCreate />;
}
