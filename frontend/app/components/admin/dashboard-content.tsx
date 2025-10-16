import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";

const DashboardContent: React.FC = () => {
  const stats = [
    {
      title: "Total Users",
      value: "2,543",
      description: "+12% from last month",
      trend: "up",
    },
    {
      title: "Total Products",
      value: "1,234",
      description: "+8% from last month",
      trend: "up",
    },
    {
      title: "Total Orders",
      value: "856",
      description: "-3% from last month",
      trend: "down",
    },
    {
      title: "Revenue",
      value: "$45,231",
      description: "+18% from last month",
      trend: "up",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest activities from your platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    New user registration
                  </p>
                  <p className="text-sm text-muted-foreground">
                    John Doe joined 2 minutes ago
                  </p>
                </div>
                <div className="text-xs text-muted-foreground">2m ago</div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Product updated
                  </p>
                  <p className="text-sm text-muted-foreground">
                    iPhone 15 price was updated
                  </p>
                </div>
                <div className="text-xs text-muted-foreground">1h ago</div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    New order placed
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Order #12345 for $299.99
                  </p>
                </div>
                <div className="text-xs text-muted-foreground">3h ago</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="p-3 border rounded-lg hover:bg-accent cursor-pointer transition-colors">
                <div className="font-medium">Add New Product</div>
                <div className="text-sm text-muted-foreground">
                  Create a new product listing
                </div>
              </div>
              <div className="p-3 border rounded-lg hover:bg-accent cursor-pointer transition-colors">
                <div className="font-medium">Manage Users</div>
                <div className="text-sm text-muted-foreground">
                  View and edit user accounts
                </div>
              </div>
              <div className="p-3 border rounded-lg hover:bg-accent cursor-pointer transition-colors">
                <div className="font-medium">View Reports</div>
                <div className="text-sm text-muted-foreground">
                  Analytics and insights
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <CardDescription>Latest orders from your customers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative w-full overflow-auto">
            <table className="w-full caption-bottom text-sm">
              <thead className="[&_tr]:border-b">
                <tr className="border-b transition-colors hover:bg-muted/50">
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                    Order ID
                  </th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                    Customer
                  </th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                    Product
                  </th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                    Amount
                  </th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="[&_tr:last-child]:border-0">
                <tr className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-4 align-middle">#12345</td>
                  <td className="p-4 align-middle">John Doe</td>
                  <td className="p-4 align-medium">iPhone 15</td>
                  <td className="p-4 align-medium">$999.00</td>
                  <td className="p-4 align-middle">
                    <span className="inline-flex items-center rounded-full bg-green-100 text-green-800 px-2.5 py-0.5 text-xs font-medium">
                      Completed
                    </span>
                  </td>
                  <td className="p-4 align-medium">2024-01-15</td>
                </tr>
                <tr className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-4 align-middle">#12346</td>
                  <td className="p-4 align-middle">Jane Smith</td>
                  <td className="p-4 align-medium">MacBook Pro</td>
                  <td className="p-4 align-medium">$2,499.00</td>
                  <td className="p-4 align-middle">
                    <span className="inline-flex items-center rounded-full bg-yellow-100 text-yellow-800 px-2.5 py-0.5 text-xs font-medium">
                      Processing
                    </span>
                  </td>
                  <td className="p-4 align-medium">2024-01-14</td>
                </tr>
                <tr className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-4 align-middle">#12347</td>
                  <td className="p-4 align-middle">Bob Johnson</td>
                  <td className="p-4 align-medium">AirPods Pro</td>
                  <td className="p-4 align-medium">$249.00</td>
                  <td className="p-4 align-middle">
                    <span className="inline-flex items-center rounded-full bg-blue-100 text-blue-800 px-2.5 py-0.5 text-xs font-medium">
                      Shipped
                    </span>
                  </td>
                  <td className="p-4 align-medium">2024-01-13</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardContent;
