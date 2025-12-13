import Contact from "~/components/feature/public/contact/contact";

export function meta() {
  return [
    { title: "Liên hệ với chúng tôi - Hỗ trợ 24/7 | E-Shop" },
    {
      name: "description",
      content:
        "Liên hệ với E-Shop để được tư vấn và hỗ trợ 24/7. Hotline: 1900 xxxx, Email: support@example.com. Chúng tôi luôn sẵn sàng giải đáp mọi thắc mắc của bạn.",
    },
    {
      name: "keywords",
      content:
        "liên hệ, hỗ trợ, tư vấn, hotline, email, địa chỉ, customer service",
    },
    // Open Graph
    { property: "og:title", content: "Liên hệ với chúng tôi - E-Shop" },
    {
      property: "og:description",
      content:
        "Liên hệ với E-Shop để được tư vấn và hỗ trợ 24/7. Chúng tôi luôn sẵn sàng lắng nghe.",
    },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "/og-contact.jpg" },
    // Twitter Card
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: "Liên hệ - E-Shop" },
  ];
}

export default function ContactRoute() {
  return <Contact />;
}
