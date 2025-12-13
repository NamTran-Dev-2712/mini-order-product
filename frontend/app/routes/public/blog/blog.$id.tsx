import type { Route } from "./+types/blog.$id";
import BlogDetail from "~/components/feature/public/blog/blog-detail";

export function meta({ params }: Route.MetaArgs) {
  // TODO: Fetch post data and use dynamic meta tags based on blog post
  return [
    { title: "iPhone 15 Pro Max: Đánh giá chi tiết - E-Shop Blog" },
    {
      name: "description",
      content:
        "Đánh giá chi tiết iPhone 15 Pro Max sau 1 tháng sử dụng. Thiết kế, hiệu năng, camera, pin và nhiều hơn nữa.",
    },
    {
      name: "keywords",
      content:
        "iPhone 15 Pro Max, đánh giá, review, Apple, smartphone, công nghệ",
    },
    // Open Graph
    { property: "og:title", content: "iPhone 15 Pro Max: Đánh giá chi tiết" },
    {
      property: "og:description",
      content:
        "Đánh giá chi tiết sau 1 tháng sử dụng iPhone 15 Pro Max. Thiết kế, hiệu năng, camera, pin.",
    },
    { property: "og:type", content: "article" },
    { property: "og:image", content: "/og-blog-iphone-15.jpg" },
    // Twitter Card
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "iPhone 15 Pro Max: Đánh giá chi tiết" },
    {
      name: "twitter:description",
      content: "Đánh giá chi tiết sau 1 tháng sử dụng",
    },
    // Article specific
    { property: "article:published_time", content: "2024-12-10" },
    { property: "article:author", content: "Nguyễn Văn A" },
    { property: "article:tag", content: "iPhone" },
    { property: "article:tag", content: "Apple" },
    { property: "article:tag", content: "Smartphone" },
  ];
}

export async function loader({ params }: Route.LoaderArgs) {
  const { id } = params;
  // TODO: Fetch blog post data from API
  return { id };
}

export default function BlogDetailRoute() {
  return <BlogDetail />;
}
