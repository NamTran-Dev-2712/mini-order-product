import ProductUpdate from "~/components/feature/admin/product/update/product.update";
import type { Route } from "./+types/product.update";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Product Update - Admin Panel" },
    {
      name: "description",
      content: "Update product details and their hierarchy",
    },
  ];
}

export default function ProductUpdatePage() {
  return <ProductUpdate />;
}
