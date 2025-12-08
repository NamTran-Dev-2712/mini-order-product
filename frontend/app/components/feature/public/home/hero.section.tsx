import { Button } from "~/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-4xl text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            <span>Sản phẩm chất lượng cao</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Khám phá những sản phẩm{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              tuyệt vời
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Trải nghiệm mua sắm trực tuyến với hàng ngàn sản phẩm chất lượng,
            giá cả hợp lý và dịch vụ tận tâm
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="gap-2 group">
              <Link to="/products">
                Mua sắm ngay
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/about">Tìm hiểu thêm</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t">
            <div className="space-y-1">
              <p className="text-3xl md:text-4xl font-bold text-primary">
                1000+
              </p>
              <p className="text-sm text-muted-foreground">Sản phẩm</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl md:text-4xl font-bold text-primary">
                5000+
              </p>
              <p className="text-sm text-muted-foreground">Khách hàng</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl md:text-4xl font-bold text-primary">
                4.8★
              </p>
              <p className="text-sm text-muted-foreground">Đánh giá</p>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl opacity-50" />
      </div>
    </section>
  );
};

export default HeroSection;
