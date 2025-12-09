import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { ShoppingCart, Package, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const EmptyCart = () => {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
      <Card className="max-w-2xl mx-auto border-dashed">
        <CardContent className="p-8 md:p-12 text-center space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Outer circle with animation */}
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
              <div className="relative h-24 w-24 md:h-32 md:w-32 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                <ShoppingCart className="h-12 w-12 md:h-16 md:w-16 text-primary" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold">Giỏ hàng trống</h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto">
              Bạn chưa có sản phẩm nào trong giỏ hàng. Hãy khám phá các sản phẩm
              tuyệt vời của chúng tôi!
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-muted/50">
              <Package className="h-6 w-6 text-primary" />
              <p className="text-xs font-medium">Sản phẩm chất lượng</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-muted/50">
              <ShoppingCart className="h-6 w-6 text-primary" />
              <p className="text-xs font-medium">Mua sắm dễ dàng</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-muted/50">
              <ArrowRight className="h-6 w-6 text-primary" />
              <p className="text-xs font-medium">Giao hàng nhanh</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <Button asChild size="lg" className="group">
              <Link to="/products">
                <ShoppingCart className="h-5 w-5 mr-2 group-hover:animate-bounce" />
                Khám phá sản phẩm
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/">Về trang chủ</Link>
            </Button>
          </div>

          {/* Additional Info */}
          <div className="pt-6 border-t">
            <p className="text-xs text-muted-foreground">
              💡 Mẹo: Thêm sản phẩm vào giỏ hàng để không bỏ lỡ những ưu đãi đặc
              biệt!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmptyCart;
