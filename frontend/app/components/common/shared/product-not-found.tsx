import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { AlertCircle, ArrowLeft, Home, Search } from "lucide-react";
import { Link } from "react-router";

interface ProductNotFoundProps {
  slug?: string;
}

const ProductNotFound = ({ slug }: ProductNotFoundProps) => {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 md:p-12">
          <div className="flex flex-col items-center text-center space-y-6">
            {/* Icon */}
            <div className="h-20 w-20 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="h-10 w-10 text-destructive" />
            </div>

            {/* Title */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold">
                Không tìm thấy sản phẩm
              </h1>
              {slug && (
                <p className="text-muted-foreground">
                  Sản phẩm với slug "<span className="font-mono">{slug}</span>"
                  không tồn tại hoặc đã bị xóa
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-muted-foreground max-w-md">
              Sản phẩm bạn đang tìm kiếm có thể đã hết hàng, bị xóa hoặc liên
              kết không chính xác. Vui lòng kiểm tra lại hoặc tìm kiếm sản phẩm
              khác.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button asChild size="lg" className="gap-2">
                <Link to="/products">
                  <Search className="h-4 w-4" />
                  Xem tất cả sản phẩm
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <Link to="/">
                  <Home className="h-4 w-4" />
                  Về trang chủ
                </Link>
              </Button>
            </div>

            {/* Go Back Button */}
            <Button
              variant="ghost"
              onClick={() => window.history.back()}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại trang trước
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Help Section */}
      <div className="max-w-2xl mx-auto mt-8">
        <Card className="bg-muted/50">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-3">Bạn cần hỗ trợ?</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Liên hệ bộ phận chăm sóc khách hàng qua hotline</li>
              <li>• Gửi email cho chúng tôi để được tư vấn</li>
              <li>• Trò chuyện trực tuyến với nhân viên hỗ trợ</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProductNotFound;
