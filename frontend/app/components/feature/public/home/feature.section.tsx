import { Card, CardContent } from "~/components/ui/card";
import { Truck, Shield, Headphones, CreditCard } from "lucide-react";

const FEATURES = [
  {
    icon: Truck,
    title: "Giao hàng nhanh",
    description: "Miễn phí vận chuyển cho đơn hàng trên 500.000đ",
  },
  {
    icon: Shield,
    title: "Bảo hành chính hãng",
    description: "Cam kết sản phẩm chính hãng 100%",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ 24/7",
    description: "Đội ngũ tư vấn nhiệt tình, chuyên nghiệp",
  },
  {
    icon: CreditCard,
    title: "Thanh toán an toàn",
    description: "Nhiều phương thức thanh toán tiện lợi",
  },
];

const FeatureSection = () => {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => (
            <Card
              key={index}
              className="border-none shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
