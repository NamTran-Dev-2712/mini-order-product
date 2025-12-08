import { Button } from "~/components/ui/button";
import ProductCard from "~/components/common/card/client/product.card";
import CardItemLoading from "~/components/common/loading/card-item.loading";
import { useProducts } from "~/hooks/react-query/use-product-query";
import type { ProductResponse } from "~/services/product/dto/get-product.response";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";

const FeaturedProducts = () => {
  // Fetch featured products (first 8 active products)
  const { data: productsData, isLoading } = useProducts({
    search: "",
    isActive: true,
    page: 1,
    limit: 8,
  });

  const handleAddToCart = (product: ProductResponse) => {
    toast.success(`Đã thêm "${product.name}" vào giỏ hàng`, {
      description: `Số lượng: 1`,
    });
  };

  const handleViewDetail = (product: ProductResponse) => {
    console.log("View detail:", product.slug);
  };

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="text-3xl font-bold tracking-tight">
                Sản phẩm nổi bật
              </h2>
            </div>
            <p className="text-muted-foreground">
              Khám phá những sản phẩm được yêu thích nhất
            </p>
          </div>
          <Button asChild variant="outline" className="gap-2 hidden sm:flex">
            <Link to="/products">
              Xem tất cả
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <CardItemLoading
                key={index}
                showIcon={false}
                showTitle={false}
                showDescription={true}
                showFooter={true}
                showAvatar={false}
                lines={3}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productsData?.products?.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onViewDetail={handleViewDetail}
              />
            ))}
          </div>
        )}

        {/* Mobile View All Button */}
        <div className="flex justify-center mt-8 sm:hidden">
          <Button asChild variant="outline" className="gap-2">
            <Link to="/products">
              Xem tất cả sản phẩm
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
