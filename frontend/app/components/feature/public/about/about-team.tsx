import { motion } from "framer-motion";
import { Card, CardContent } from "~/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Badge } from "~/components/ui/badge";
import { Facebook, Twitter, Linkedin, Mail } from "lucide-react";
import { Button } from "~/components/ui/button";

const team = [
  {
    name: "Nguyễn Văn A",
    role: "CEO & Founder",
    image: "https://i.pravatar.cc/300?img=12",
    bio: "10+ năm kinh nghiệm trong ngành công nghệ và thương mại điện tử",
    socials: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
      email: "mailto:nguyenvana@example.com",
    },
  },
  {
    name: "Trần Thị B",
    role: "CTO",
    image: "https://i.pravatar.cc/300?img=45",
    bio: "Chuyên gia công nghệ với nhiều năm kinh nghiệm phát triển hệ thống",
    socials: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
      email: "mailto:tranthib@example.com",
    },
  },
  {
    name: "Lê Văn C",
    role: "Head of Marketing",
    image: "https://i.pravatar.cc/300?img=33",
    bio: "Chuyên gia marketing với nhiều chiến dịch thành công",
    socials: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
      email: "mailto:levanc@example.com",
    },
  },
  {
    name: "Phạm Thị D",
    role: "Customer Success Manager",
    image: "https://i.pravatar.cc/300?img=47",
    bio: "Đam mê mang đến trải nghiệm tốt nhất cho khách hàng",
    socials: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
      email: "mailto:phamthid@example.com",
    },
  },
];

const AboutTeam = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">
            Đội ngũ của chúng tôi
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Gặp gỡ những người tạo nên sự khác biệt
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Đội ngũ chuyên nghiệp, tận tâm và luôn sẵn sàng mang đến những trải
            nghiệm tốt nhất cho khách hàng.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="relative mb-4 inline-block">
                    <Avatar className="w-24 h-24 border-4 border-background shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback>{member.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center border-4 border-background">
                      <span className="text-xs text-primary-foreground">✓</span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <Badge variant="outline" className="mb-3">
                    {member.role}
                  </Badge>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      asChild
                    >
                      <a
                        href={member.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Facebook className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      asChild
                    >
                      <a
                        href={member.socials.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      asChild
                    >
                      <a
                        href={member.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      asChild
                    >
                      <a href={member.socials.email}>
                        <Mail className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
