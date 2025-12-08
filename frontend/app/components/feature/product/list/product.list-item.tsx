import ProductCard from "~/components/common/card/client/product.card";
import type { ProductResponse } from "~/services/product/dto/get-product.response";

interface ProductListItemProps {
  products: ProductResponse[];
  onAddToCart?: (product: ProductResponse) => void;
  onViewDetail?: (product: ProductResponse) => void;
}

const ProductListItem = ({
  products,
  onAddToCart,
  onViewDetail,
}: ProductListItemProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onViewDetail={onViewDetail}
        />
      ))}
    </div>
  );
};

export default ProductListItem;
