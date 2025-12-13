import About from "~/components/feature/public/about/about";

export function meta() {
  return [
    { title: "Về chúng tôi - Đồng hành cùng công nghệ | E-Shop" },
    {
      name: "description",
      content:
        "Tìm hiểu về E-Shop - nền tảng thương mại điện tử hàng đầu Việt Nam chuyên cung cấp các sản phẩm công nghệ chính hãng với giá cả cạnh tranh. Hơn 10 năm kinh nghiệm phục vụ hàng triệu khách hàng.",
    },
    {
      name: "keywords",
      content:
        "về chúng tôi, giới thiệu, e-shop, thương mại điện tử, công nghệ, điện thoại, laptop, phụ kiện",
    },
    // Open Graph
    { property: "og:title", content: "Về chúng tôi - E-Shop" },
    {
      property: "og:description",
      content:
        "Tìm hiểu về E-Shop - nền tảng thương mại điện tử hàng đầu chuyên cung cấp các sản phẩm công nghệ chính hãng.",
    },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "/og-about.jpg" },
    // Twitter Card
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Về chúng tôi - E-Shop" },
    {
      name: "twitter:description",
      content:
        "Tìm hiểu về E-Shop - nền tảng thương mại điện tử hàng đầu Việt Nam.",
    },
  ];
}

export default function AboutRoute() {
  return <About />;
}
