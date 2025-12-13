import { motion } from "framer-motion";
import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import type { BlogCategory } from "~/types/entities/blog.types";

interface BlogSidebarProps {
  categories: BlogCategory[];
  selectedCategory?: string;
  onCategoryChange?: (slug: string) => void;
}

const popularTags = [
  "Smartphone",
  "Laptop",
  "Gaming",
  "AI",
  "IoT",
  "5G",
  "Review",
  "Tips",
];

const BlogSidebar = ({
  categories,
  selectedCategory,
  onCategoryChange,
}: BlogSidebarProps) => {
  return (
    <div className="space-y-6">
      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-6">
            <h3 className="font-bold text-lg mb-4">Danh mục</h3>
            <div className="space-y-2">
              <Button
                variant={!selectedCategory ? "default" : "ghost"}
                className="w-full justify-between"
                onClick={() => onCategoryChange?.("")}
              >
                <span>Tất cả</span>
                <Badge variant="secondary">
                  {categories.reduce((sum, cat) => sum + cat.count, 0)}
                </Badge>
              </Button>
              {categories.map((category) => (
                <Button
                  key={category.slug}
                  variant={
                    selectedCategory === category.slug ? "default" : "ghost"
                  }
                  className="w-full justify-between"
                  onClick={() => onCategoryChange?.(category.slug)}
                >
                  <span>{category.name}</span>
                  <Badge variant="secondary">{category.count}</Badge>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Popular Tags */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardContent className="p-6">
            <h3 className="font-bold text-lg mb-4">Tags phổ biến</h3>
            <div className="flex flex-wrap gap-2">
              {popularTags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Newsletter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📧</span>
            </div>
            <h3 className="font-bold text-lg mb-2">Đăng ký nhận tin</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Nhận tin tức và ưu đãi mới nhất qua email
            </p>
            <Button className="w-full">Đăng ký ngay</Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default BlogSidebar;
