import { useLoaderData } from "react-router";
import type { Route } from "./+types/blog.$id";

export function meta({ params }: Route.MetaArgs) {
  return [
    { title: `Blog ${params.id}` },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ params }: Route.LoaderArgs) {
  const { id } = params;
  return { id, name: `Blog ${id}` };
}

export default function DetailBlog() {
  const { name } = useLoaderData<typeof loader>();

  return <div className="text-2xl">{name}</div>;
}
