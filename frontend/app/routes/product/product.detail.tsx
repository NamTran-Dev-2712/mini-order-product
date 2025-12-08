import type { Route } from "./+types/product.detail";
import { useLoaderData } from "react-router";
import ProductDetail from "~/components/feature/product/detail/product.detail";
import ProductNotFound from "~/components/common/shared/product-not-found";
import { productServiceFromServer } from "~/services/product/product.server";
import type { GetProductDetailResponse } from "~/services/product/dto/get-product.response";
import { formatImageUrl } from "~/common/helpers/format.helper";

export async function loader({ params, request }: Route.LoaderArgs) {
  const slug = params.slug;

  if (!slug) {
    return { product: null, slug: null };
  }

  try {
    const response = await productServiceFromServer.getProductBySlug(
      slug,
      request,
    );

    if (response.success && response.data) {
      return { product: response.data, slug };
    }

    return { product: null, slug };
  } catch (error) {
    console.error("Error loading product:", error);
    return { product: null, slug };
  }
}

export function meta({ data }: Route.MetaArgs) {
  if (!data?.product) {
    return [
      { title: "Sản phẩm không tồn tại - Cửa Hàng" },
      { name: "description", content: "Sản phẩm bạn tìm kiếm không tồn tại" },
    ];
  }

  const product = data.product as GetProductDetailResponse;
  const imageUrl = formatImageUrl(product.image);

  return [
    { title: `${product.name} - Cửa Hàng` },
    {
      name: "description",
      content:
        product.description ||
        `Mua ${product.name} với giá ${new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND",
        }).format(product.price)}. Còn ${product.stockQuantity} sản phẩm.`,
    },
    { property: "og:title", content: `${product.name} - Cửa Hàng` },
    {
      property: "og:description",
      content:
        product.description ||
        `Mua ${product.name} với giá tốt nhất tại cửa hàng chúng tôi`,
    },
    { property: "og:image", content: imageUrl },
    { property: "og:type", content: "product" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: product.name },
    {
      name: "twitter:description",
      content: product.description || `Mua ${product.name} ngay hôm nay`,
    },
    { name: "twitter:image", content: imageUrl },
  ];
}

export default function ProductDetailPage() {
  const { product, slug } = useLoaderData<typeof loader>();

  if (!product) {
    return <ProductNotFound slug={slug || undefined} />;
  }

  return <ProductDetail product={product} />;
}
