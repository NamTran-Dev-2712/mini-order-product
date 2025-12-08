import { Card, CardContent } from "~/components/ui/card";
import { useCategories } from "~/hooks/react-query/use-category-query";
import { Skeleton } from "~/components/ui/skeleton";
import { Link } from "react-router";
import { ArrowRight, FolderOpen } from "lucide-react";

const CategoriesSection = () => {
  // Fetch parent categories
  const { data: categoriesData, isLoading } = useCategories({
    search: "",
    isActive: true,
    isParent: true,
    parentId: undefined,
  });

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8 space-y-2">
          <div className="flex items-center justify-center gap-2">
            <FolderOpen className="h-5 w-5 text-primary" />
            <h2 className="text-3xl font-bold tracking-tight">
              Danh mục sản phẩm
            </h2>
          </div>
          <p className="text-muted-foreground">
            Tìm kiếm sản phẩm theo danh mục yêu thích của bạn
          </p>
        </div>

        {/* Categories Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <Skeleton className="h-12 w-12 rounded-full mx-auto mb-3" />
                  <Skeleton className="h-4 w-3/4 mx-auto mb-2" />
                  <Skeleton className="h-3 w-1/2 mx-auto" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categoriesData?.categories?.map((category) => (
              <Link
                key={category.id}
                to={`/products?categoryId=${category.id}`}
              >
                <Card className="group hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer h-full">
                  <CardContent className="p-6 text-center space-y-3">
                    {/* Icon/Avatar placeholder */}
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                      <FolderOpen className="h-8 w-8 text-primary" />
                    </div>

                    {/* Category Name */}
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      {category.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {category.description}
                        </p>
                      )}
                    </div>

                    {/* Hover Arrow */}
                    <div className="flex items-center justify-center gap-1 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Xem sản phẩm</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading &&
          (!categoriesData?.categories ||
            categoriesData.categories.length === 0) && (
            <div className="text-center py-12">
              <FolderOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                Chưa có danh mục nào được hiển thị
              </p>
            </div>
          )}
      </div>
    </section>
  );
};

export default CategoriesSection;
