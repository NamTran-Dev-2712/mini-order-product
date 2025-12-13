import { motion } from "framer-motion";
import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Sparkles, Target, Users, Award } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Sứ mệnh của chúng tôi",
    description:
      "Mang đến những sản phẩm công nghệ chất lượng cao với giá cả hợp lý, giúp mọi người tiếp cận công nghệ dễ dàng hơn.",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-950/30",
  },
  {
    icon: Sparkles,
    title: "Tầm nhìn",
    description:
      "Trở thành nền tảng thương mại điện tử hàng đầu Việt Nam, được tin tưởng bởi hàng triệu khách hàng.",
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-100 dark:bg-purple-950/30",
  },
  {
    icon: Users,
    title: "Giá trị cốt lõi",
    description:
      "Đặt khách hàng làm trung tâm, cam kết chất lượng, đổi mới không ngừng và phát triển bền vững.",
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-950/30",
  },
  {
    icon: Award,
    title: "Cam kết chất lượng",
    description:
      "Sản phẩm chính hãng 100%, bảo hành đầy đủ, chính sách đổi trả linh hoạt trong 30 ngày.",
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-950/30",
  },
];

const AboutValues = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">
            Giá trị của chúng tôi
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Những gì chúng tôi đại diện
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Chúng tôi xây dựng dựa trên nền tảng của sự tin tưởng, chất lượng và
            cam kết phục vụ khách hàng tốt nhất.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={`shrink-0 w-12 h-12 rounded-lg ${value.bgColor} flex items-center justify-center`}
                      >
                        <Icon className={`w-6 h-6 ${value.color}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">
                          {value.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutValues;
