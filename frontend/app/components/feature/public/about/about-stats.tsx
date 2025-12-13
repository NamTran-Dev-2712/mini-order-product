import { motion } from "framer-motion";
import { Card, CardContent } from "~/components/ui/card";
import { TrendingUp, Users, Package, Award } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: "300%",
    label: "Tăng trưởng hàng năm",
    description: "Tốc độ tăng trưởng ổn định",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-950/30",
  },
  {
    icon: Users,
    value: "1M+",
    label: "Khách hàng tin tưởng",
    description: "Trên toàn quốc",
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-950/30",
  },
  {
    icon: Package,
    value: "50K+",
    label: "Đơn hàng mỗi tháng",
    description: "Được xử lý thành công",
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-100 dark:bg-purple-950/30",
  },
  {
    icon: Award,
    value: "99%",
    label: "Tỉ lệ hài lòng",
    description: "Từ khách hàng",
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-950/30",
  },
];

const AboutStats = () => {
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Thành tựu của chúng tôi
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Những con số nói lên sự tin tưởng và thành công của chúng tôi trong
            suốt hành trình phát triển.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${stat.bgColor} mb-4`}
                    >
                      <Icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                    <div className="text-4xl font-bold mb-2">{stat.value}</div>
                    <div className="font-semibold text-lg mb-1">
                      {stat.label}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {stat.description}
                    </p>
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

export default AboutStats;
