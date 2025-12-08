import type { Route } from "./+types/product.list";
import ProductList from "~/components/feature/product/list/product.list";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Danh Sách Sản Phẩm - Cửa Hàng" },
    {
      name: "description",
      content: "Khám phá bộ sưu tập sản phẩm đa dạng của chúng tôi",
    },
  ];
}

export default function ProductListPage() {
  return <ProductList />;
}
