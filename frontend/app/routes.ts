import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  // main layout
  layout("./layouts/main.layout.tsx", [
    // client routes
    layout("./components/provider/client.provider.tsx", [
      layout("./layouts/client/client.layout.tsx", [
        // public routes
        index("./routes/public/home.tsx"),
        route("about", "./routes/public/about.tsx"),
        route("contact", "./routes/public/contact.tsx"),
        route("blog", "./routes/public/blog/blog.tsx"),
        route("blog/:id", "./routes/public/blog/blog.$id.tsx"),

        // product routes
        ...prefix("products", [
          index("./routes/product/product.list.tsx"),
          route(":slug", "./routes/product/product.detail.tsx"),
        ]),

        // cart routes
        layout("./components/provider/auth.provider.tsx", [
          ...prefix("cart", [index("./routes/cart/cart.view.tsx")]),

          // order routes
          ...prefix("order", [
            route("checkout", "./routes/order/checkout.tsx"),
            route(":id/success", "./routes/order/order.success.tsx"),
          ]),
        ]),
      ]),
    ]),

    // auth routes
    layout("./layouts/auth/auth.layout.tsx", [
      route("login", "./routes/auth/login.tsx"),
      route("register", "./routes/auth/register.tsx"),
    ]),

    // admin routes
    ...prefix("admin", [
      layout("./components/provider/role.provider.tsx", [
        layout("./layouts/admin/admin.layout.tsx", [
          route("dashboard", "./routes/admin/dashboard.tsx"),

          ...prefix("products", [
            // product
            index("./routes/admin/product/product.management.tsx"),
            route("create", "./routes/admin/product/product.create.tsx"),
            route("update/:id", "./routes/admin/product/product.update.tsx"),

            // categories
            route("categories", "./routes/admin/categories.tsx"),
          ]),

          // orders
          ...prefix("orders", [
            index("./routes/admin/order/order.management.tsx"),
          ]),
        ]),
      ]),
    ]),
  ]),
] satisfies RouteConfig;
