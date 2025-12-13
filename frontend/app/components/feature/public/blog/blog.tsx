import { useState } from "react";
import BlogHero from "./blog-hero";
import BlogCard from "./blog-card";
import BlogSidebar from "./blog-sidebar";
import { Button } from "~/components/ui/button";
import { Loader2 } from "lucide-react";
import type { BlogPost, BlogCategory } from "~/types/entities/blog.types";

// Mock data - Replace with real API calls
const mockPosts: BlogPost[] = [
  {
    id: 1,
    title: "iPhone 15 Pro Max: Đánh giá chi tiết sau 1 tháng sử dụng",
    slug: "iphone-15-pro-max-review",
    excerpt:
      "Sau một tháng trải nghiệm, iPhone 15 Pro Max đã để lại ấn tượng gì với người dùng? Cùng tìm hiểu chi tiết trong bài viết này.",
    content: "",
    coverImage:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop",
    category: "Review",
    tags: ["iPhone", "Apple", "Smartphone"],
    author: {
      name: "Nguyễn Văn A",
      avatar: "https://i.pravatar.cc/300?img=12",
      role: "Tech Reviewer",
    },
    publishedAt: "2024-12-10",
    readTime: 8,
    views: 15420,
  },
  {
    id: 2,
    title: "Top 10 laptop gaming giá rẻ đáng mua nhất 2024",
    slug: "top-10-laptop-gaming-gia-re-2024",
    excerpt:
      "Khám phá danh sách 10 laptop gaming có cấu hình mạnh mẽ nhưng giá cả phải chăng, phù hợp với sinh viên và game thủ.",
    content: "",
    coverImage:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop",
    category: "Hướng dẫn",
    tags: ["Laptop", "Gaming", "Budget"],
    author: {
      name: "Trần Thị B",
      avatar: "https://i.pravatar.cc/300?img=45",
      role: "Gaming Expert",
    },
    publishedAt: "2024-12-09",
    readTime: 12,
    views: 23100,
  },
  {
    id: 3,
    title: "AI trong smartphone: Tương lai hay chỉ là trào lưu?",
    slug: "ai-trong-smartphone-tuong-lai",
    excerpt:
      "Công nghệ AI đang ngày càng được tích hợp nhiều vào smartphone. Liệu đây có phải là tương lai của ngành công nghệ di động?",
    content: "",
    coverImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop",
    category: "Công nghệ",
    tags: ["AI", "Smartphone", "Innovation"],
    author: {
      name: "Lê Văn C",
      avatar: "https://i.pravatar.cc/300?img=33",
      role: "Tech Analyst",
    },
    publishedAt: "2024-12-08",
    readTime: 6,
    views: 18750,
  },
  {
    id: 4,
    title: "Hướng dẫn chọn tai nghe True Wireless phù hợp",
    slug: "huong-dan-chon-tai-nghe-true-wireless",
    excerpt:
      "Với hàng trăm mẫu tai nghe True Wireless trên thị trường, làm sao để chọn được sản phẩm phù hợp? Cùng tìm hiểu ngay.",
    content: "",
    coverImage:
      "https://images.unsplash.com/photo-1590658165838-15269f42ccfe?w=800&auto=format&fit=crop",
    category: "Hướng dẫn",
    tags: ["Tai nghe", "Audio", "Guide"],
    author: {
      name: "Phạm Thị D",
      avatar: "https://i.pravatar.cc/300?img=47",
      role: "Audio Specialist",
    },
    publishedAt: "2024-12-07",
    readTime: 10,
    views: 12340,
  },
  {
    id: 5,
    title: "Samsung Galaxy S24 Ultra vs iPhone 15 Pro Max",
    slug: "samsung-galaxy-s24-ultra-vs-iphone-15-pro-max",
    excerpt:
      "So sánh chi tiết hai flagship hàng đầu thị trường: Samsung Galaxy S24 Ultra và iPhone 15 Pro Max. Đâu là lựa chọn tốt hơn?",
    content: "",
    coverImage:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop",
    category: "So sánh",
    tags: ["Samsung", "iPhone", "Flagship"],
    author: {
      name: "Nguyễn Văn A",
      avatar: "https://i.pravatar.cc/300?img=12",
      role: "Tech Reviewer",
    },
    publishedAt: "2024-12-06",
    readTime: 15,
    views: 31200,
  },
  {
    id: 6,
    title: "5 mẹo tối ưu pin cho smartphone Android",
    slug: "5-meo-toi-uu-pin-android",
    excerpt:
      "Khám phá những mẹo đơn giản nhưng hiệu quả để kéo dài thời lượng pin cho smartphone Android của bạn.",
    content: "",
    coverImage:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop",
    category: "Tips & Tricks",
    tags: ["Android", "Battery", "Tips"],
    author: {
      name: "Trần Thị B",
      avatar: "https://i.pravatar.cc/300?img=45",
      role: "Mobile Expert",
    },
    publishedAt: "2024-12-05",
    readTime: 5,
    views: 9800,
  },
];

const mockCategories: BlogCategory[] = [
  { id: 1, name: "Review", slug: "review", count: 24 },
  { id: 2, name: "Hướng dẫn", slug: "huong-dan", count: 18 },
  { id: 3, name: "Công nghệ", slug: "cong-nghe", count: 32 },
  { id: 4, name: "So sánh", slug: "so-sanh", count: 15 },
  { id: 5, name: "Tips & Tricks", slug: "tips-tricks", count: 21 },
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [displayCount, setDisplayCount] = useState(6);
  const [isLoading, setIsLoading] = useState(false);

  const filteredPosts = selectedCategory
    ? mockPosts.filter(
        (post) =>
          post.category.toLowerCase() === selectedCategory.toLowerCase(),
      )
    : mockPosts;

  const displayedPosts = filteredPosts.slice(0, displayCount);
  const hasMore = displayCount < filteredPosts.length;

  const handleLoadMore = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setDisplayCount((prev) => prev + 6);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen">
      <BlogHero />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main content */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {displayedPosts.map((post, index) => (
                  <BlogCard key={post.id} post={post} index={index} />
                ))}
              </div>

              {hasMore && (
                <div className="text-center">
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={handleLoadMore}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Đang tải...
                      </>
                    ) : (
                      "Xem thêm bài viết"
                    )}
                  </Button>
                </div>
              )}

              {filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    Không tìm thấy bài viết nào.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <BlogSidebar
                  categories={mockCategories}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
