import Register from "~/components/feature/auth/register/register.form";
import type { Route } from "./+types/login";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Register" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function RegisterPage() {
  return <Register />;
}
