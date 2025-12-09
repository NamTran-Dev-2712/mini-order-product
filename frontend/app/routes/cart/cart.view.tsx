import type { Route } from "./+types/cart.view";
import CartView from "~/components/feature/cart/cart.view";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Giỏ hàng - Mua sắm trực tuyến" },
    {
      name: "description",
      content:
        "Xem và quản lý giỏ hàng của bạn. Thanh toán nhanh chóng, an toàn với nhiều phương thức thanh toán tiện lợi.",
    },
    {
      property: "og:title",
      content: "Giỏ hàng - Mua sắm trực tuyến",
    },
    {
      property: "og:description",
      content:
        "Xem và quản lý giỏ hàng của bạn. Thanh toán nhanh chóng, an toàn.",
    },
    { property: "og:type", content: "website" },
    {
      name: "twitter:card",
      content: "summary",
    },
    {
      name: "twitter:title",
      content: "Giỏ hàng - Mua sắm trực tuyến",
    },
    {
      name: "twitter:description",
      content:
        "Xem và quản lý giỏ hàng của bạn. Thanh toán nhanh chóng, an toàn.",
    },
  ];
}

export default function Cart() {
  return <CartView />;
}
