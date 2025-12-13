import Blog from "~/components/feature/public/blog/blog";

export function meta() {
  return [
    { title: "Blog & Tin tức công nghệ - Đánh giá, hướng dẫn | E-Shop" },
    {
      name: "description",
      content:
        "Cập nhật tin tức công nghệ mới nhất, đánh giá chi tiết sản phẩm, hướng dẫn sử dụng và mẹo hay. Khám phá kiến thức công nghệ cùng E-Shop.",
    },
    {
      name: "keywords",
      content:
        "blog công nghệ, tin tức, đánh giá sản phẩm, review, hướng dẫn, tips, smartphone, laptop, gadget",
    },
    // Open Graph
    { property: "og:title", content: "Blog & Tin tức công nghệ - E-Shop" },
    {
      property: "og:description",
      content:
        "Cập nhật tin tức công nghệ mới nhất, đánh giá chi tiết sản phẩm và hướng dẫn sử dụng.",
    },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "/og-blog.jpg" },
    // Twitter Card
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Blog công nghệ - E-Shop" },
    {
      name: "twitter:description",
      content: "Khám phá kiến thức công nghệ mới nhất cùng E-Shop.",
    },
  ];
}

export default function BlogRoute() {
  return <Blog />;
}
