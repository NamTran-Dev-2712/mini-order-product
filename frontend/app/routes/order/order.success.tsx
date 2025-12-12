import type { ClientLoaderFunctionArgs } from "react-router";
import OrderSuccess from "~/components/feature/order/success/order-success";

export function meta() {
  return [
    { title: "Đặt hàng thành công" },
    {
      name: "description",
      content:
        "Đơn hàng của bạn đã được đặt thành công. Cảm ơn bạn đã tin tưởng và mua sắm tại cửa hàng.",
    },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export async function clientLoader({ params }: ClientLoaderFunctionArgs) {
  // You can add authentication check here if needed
  return { orderId: params.id };
}

export default function OrderSuccessRoute() {
  return <OrderSuccess />;
}
