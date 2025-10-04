import type { Route } from "./+types/blog";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Blog" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Blog() {
  return <div className="text-2xl">Blog</div>;
}
