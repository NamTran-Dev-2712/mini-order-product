import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router";
import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import {
  Calendar,
  Clock,
  Eye,
  Share2,
  ArrowLeft,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";

// Mock data - Replace with real API
const mockPost = {
  id: 1,
  title: "iPhone 15 Pro Max: Đánh giá chi tiết sau 1 tháng sử dụng",
  slug: "iphone-15-pro-max-review",
  content: `
    <p>Sau một tháng trải nghiệm với iPhone 15 Pro Max, đây là những nhận xét chi tiết về chiếc flagship mới nhất của Apple.</p>
    
    <h2>Thiết kế và màn hình</h2>
    <p>iPhone 15 Pro Max mang đến sự thay đổi đáng kể với khung titan, nhẹ hơn và bền hơn so với thế hệ trước. Viền màn hình được làm mỏng hơn, tạo cảm giác hiện đại và sang trọng.</p>
    
    <p>Màn hình OLED 6.7 inch với ProMotion 120Hz cho trải nghiệm mượt mà tuyệt vời. Độ sáng tối đa lên đến 2000 nits giúp sử dụng ngoài trời dễ dàng.</p>
    
    <h2>Hiệu năng</h2>
    <p>Chip A17 Pro mang đến hiệu năng vượt trội, xử lý mọi tác vụ một cách dễ dàng. Gaming, edit video 4K, hay multitasking đều rất mượt mà.</p>
    
    <h2>Camera</h2>
    <p>Hệ thống camera 48MP với khả năng zoom quang học 5x cho chất lượng ảnh xuất sắc trong mọi điều kiện ánh sáng. Chế độ chụp đêm được cải thiện đáng kể.</p>
    
    <h2>Pin</h2>
    <p>Thời lượng pin sử dụng cả ngày không thành vấn đề với iPhone 15 Pro Max. Sạc nhanh 27W và hỗ trợ sạc không dây MagSafe 15W.</p>
    
    <h2>Kết luận</h2>
    <p>iPhone 15 Pro Max là một chiếc smartphone hoàn hảo cho những ai tìm kiếm hiệu năng cao cấp, camera xuất sắc và trải nghiệm iOS tối ưu. Giá cao nhưng xứng đáng với những gì nó mang lại.</p>
  `,
  coverImage:
    "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=1200&auto=format&fit=crop",
  category: "Review",
  tags: ["iPhone", "Apple", "Smartphone"],
  author: {
    name: "Nguyễn Văn A",
    avatar: "https://i.pravatar.cc/300?img=12",
    role: "Tech Reviewer",
    bio: "10+ năm kinh nghiệm đánh giá sản phẩm công nghệ",
  },
  publishedAt: "2024-12-10",
  readTime: 8,
  views: 15420,
};

const relatedPosts = [
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra: Đối thủ đáng gờm của iPhone",
    slug: "samsung-galaxy-s24-ultra-review",
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "So sánh iPhone 15 Pro Max vs iPhone 14 Pro Max",
    slug: "iphone-15-vs-14-pro-max",
    image:
      "https://images.unsplash.com/photo-1592286927505-b0501fdd6157?w=400&auto=format&fit=crop",
  },
];

const BlogDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen">
      {/* Hero section with cover image */}
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src={mockPost.coverImage}
          alt={mockPost.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-transparent" />

        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/blog")}
                className="mb-4"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Quay lại Blog
              </Button>

              <Badge className="mb-4">{mockPost.category}</Badge>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">
                {mockPost.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-white/80">
                <div className="flex items-center gap-2">
                  <Avatar className="w-10 h-10 border-2 border-white">
                    <AvatarImage src={mockPost.author.avatar} />
                    <AvatarFallback>{mockPost.author.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{mockPost.author.name}</div>
                    <div className="text-sm">{mockPost.author.role}</div>
                  </div>
                </div>

                <Separator
                  orientation="vertical"
                  className="h-10 bg-white/30"
                />

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(mockPost.publishedAt).toLocaleDateString("vi-VN")}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {mockPost.readTime} phút đọc
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {mockPost.views.toLocaleString()} lượt xem
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main content */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <CardContent className="p-6 md:p-8">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {mockPost.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Article content */}
                    <div
                      className="prose prose-lg dark:prose-invert max-w-none"
                      dangerouslySetInnerHTML={{ __html: mockPost.content }}
                    />

                    <Separator className="my-8" />

                    {/* Share buttons */}
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="font-semibold">Chia sẻ bài viết:</div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="icon">
                          <Facebook className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <Twitter className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <Linkedin className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <Separator className="my-8" />

                    {/* Author bio */}
                    <Card className="bg-muted/30">
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          <Avatar className="w-16 h-16">
                            <AvatarImage src={mockPost.author.avatar} />
                            <AvatarFallback>
                              {mockPost.author.name[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="font-semibold text-lg mb-1">
                              {mockPost.author.name}
                            </div>
                            <div className="text-sm text-muted-foreground mb-2">
                              {mockPost.author.role}
                            </div>
                            <p className="text-sm">{mockPost.author.bio}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6 space-y-6">
                {/* Related posts */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-4">
                      Bài viết liên quan
                    </h3>
                    <div className="space-y-4">
                      {relatedPosts.map((post) => (
                        <a
                          key={post.id}
                          href={`/blog/${post.slug}`}
                          className="flex gap-3 group"
                        >
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">
                              {post.title}
                            </h4>
                          </div>
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;
