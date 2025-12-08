import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import ProductCard from "~/components/common/card/client/product.card";
import CardItemLoading from "~/components/common/loading/card-item.loading";
import { useProducts } from "~/hooks/react-query/use-product-query";
import type { ProductResponse } from "~/services/product/dto/get-product.response";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

interface ProductSimilarProps {
  categoryId: number;
  currentProductId: number;
}

const ProductSimilar = ({
  categoryId,
  currentProductId,
}: ProductSimilarProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 4;

  // Fetch similar products
  const { data: productsData, isLoading } = useProducts({
    search: "",
    isActive: true,
    categoryId: categoryId,
    page: 1,
    limit: 12, // Fetch more to have enough for sliding
  });

  // Filter out current product
  const similarProducts = productsData?.products?.filter(
    (p) => p.id !== currentProductId,
  );

  const totalPages = similarProducts
    ? Math.ceil(similarProducts.length / itemsPerPage)
    : 0;

  const displayedProducts = similarProducts?.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  const handlePrevious = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  const handleAddToCart = (product: ProductResponse) => {
    toast.success(`Đã thêm "${product.name}" vào giỏ hàng`, {
      description: `Số lượng: 1`,
    });
  };

  const handleViewDetail = (product: ProductResponse) => {
    // Navigation handled by Link in ProductCard
    console.log("View detail:", product.slug);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Sản phẩm tương tự</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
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
        </CardContent>
      </Card>
    );
  }

  if (!similarProducts || similarProducts.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Sản phẩm tương tự</CardTitle>
        {totalPages > 1 && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevious}
              className="h-8 w-8"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              className="h-8 w-8"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {displayedProducts?.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onViewDetail={handleViewDetail}
            />
          ))}
        </div>

        {/* Pagination Dots */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentPage
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductSimilar;
