import type { ClientLoaderFunctionArgs } from "react-router";
import Checkout from "~/components/feature/order/checkout/checkout";

export function meta() {
  return [
    { title: "Thanh toán đơn hàng - Checkout" },
    {
      name: "description",
      content:
        "Hoàn tất thông tin đặt hàng và chọn phương thức thanh toán phù hợp với bạn.",
    },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export async function clientLoader({ request }: ClientLoaderFunctionArgs) {
  // You can add authentication check here if needed
  return null;
}

export default function CheckoutRoute() {
  return <Checkout />;
}
