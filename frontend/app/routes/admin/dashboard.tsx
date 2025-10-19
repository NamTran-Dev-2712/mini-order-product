import DashboardContent from "~/components/feature/admin/dashboard/dashboard-content";
import type { Route } from "./+types/dashboard";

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
