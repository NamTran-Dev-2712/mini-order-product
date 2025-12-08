import type { Route } from "./+types/home";
import Home from "~/components/feature/public/home/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Trang Chủ - Cửa Hàng Thương Mại Điện Tử" },
    {
      name: "description",
      content:
        "Khám phá hàng ngàn sản phẩm chất lượng với giá cả hợp lý. Giao hàng nhanh, bảo hành chính hãng và hỗ trợ 24/7.",
    },
    {
      name: "keywords",
      content:
        "mua sắm online, sản phẩm chất lượng, giao hàng nhanh, bảo hành chính hãng",
    },
    { property: "og:title", content: "Trang Chủ - Cửa Hàng" },
    {
      property: "og:description",
      content:
        "Trải nghiệm mua sắm trực tuyến tuyệt vời với hàng ngàn sản phẩm đa dạng",
    },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Trang Chủ - Cửa Hàng" },
    {
      name: "twitter:description",
      content: "Mua sắm online dễ dàng với sản phẩm chất lượng cao",
    },
  ];
}

export default function HomePage() {
  return <Home />;
}
