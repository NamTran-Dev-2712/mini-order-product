import type { Route } from "./+types/dashboard";
import DashboardContent from "~/components/admin/dashboard-content";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard - Admin Panel" },
    {
      name: "description",
      content: "Admin dashboard with analytics and overview",
    },
  ];
}

export default function DashboardPage() {
  return <DashboardContent />;
}
