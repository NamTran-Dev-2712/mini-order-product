import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("./layouts/client/client.layout.tsx", [
    index("./routes/public/home.tsx"),
    route("about", "./routes/public/about.tsx"),
  ]),
] satisfies RouteConfig;
