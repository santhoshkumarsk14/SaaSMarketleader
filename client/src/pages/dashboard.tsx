import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, ShoppingCart, TrendingUp, RefreshCw, Plus, ExternalLink } from "lucide-react";
import { SiWhatsapp, SiInstagram, SiGooglesheets } from "react-icons/si";
import { Link } from "wouter";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: stats } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: recentOrders } = useQuery({
    queryKey: ["/api/orders/recent"],
  });

  const { data: syncStatus } = useQuery({
    queryKey: ["/api/sync/status"],
  });

  const mockRevenueData = [
    { day: "Mon", revenue: 4200 },
    { day: "Tue", revenue: 3800 },
    { day: "Wed", revenue: 5100 },
    { day: "Thu", revenue: 4600 },
    { day: "Fri", revenue: 6200 },
    { day: "Sat", revenue: 7800 },
    { day: "Sun", revenue: 5400 },
  ];

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your business overview.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" size="default" asChild>
            <Link href="/sync" data-testid="button-sync-now">
              <RefreshCw className="w-4 h-4 mr-2" />
              Sync Now
            </Link>
          </Button>
          <Button size="default" asChild data-testid="button-add-product">
            <Link href="/products/new">
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalProducts || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats?.activeProducts || 0} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalOrders || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats?.pendingOrders || 0} pending
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue (7d)</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats?.revenue || "0"}</div>
            <p className="text-xs text-chart-2 mt-1">
              +{stats?.revenueGrowth || "0"}% from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sync Status</CardTitle>
            <RefreshCw className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {syncStatus?.lastSync ? "Active" : "Not Setup"}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {syncStatus?.lastSync ? `Last: ${syncStatus.lastSync}` : "Configure sync"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart and Platform Status */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={mockRevenueData}>
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px"
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Platform Connections</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0F9D58]/10 flex items-center justify-center">
                  <SiGooglesheets className="w-5 h-5 text-[#0F9D58]" />
                </div>
                <div>
                  <div className="font-medium">Google Sheets</div>
                  <div className="text-sm text-muted-foreground">Inventory sync</div>
                </div>
              </div>
              <Badge variant="secondary" className="bg-chart-2/10 text-chart-2">Connected</Badge>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 flex items-center justify-center">
                  <SiWhatsapp className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <div className="font-medium">WhatsApp Business</div>
                  <div className="text-sm text-muted-foreground">Catalog & orders</div>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild data-testid="button-connect-whatsapp">
                <Link href="/connections">
                  Connect
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#E4405F]/10 flex items-center justify-center">
                  <SiInstagram className="w-5 h-5 text-[#E4405F]" />
                </div>
                <div>
                  <div className="font-medium">Instagram Shopping</div>
                  <div className="text-sm text-muted-foreground">Product catalog</div>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild data-testid="button-connect-instagram">
                <Link href="/connections">
                  Connect
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Recent Orders</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/orders">
              View All
              <ExternalLink className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recentOrders && recentOrders.length > 0 ? (
            <div className="space-y-4">
              {recentOrders.map((order: any) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
                  <div className="flex-1">
                    <div className="font-medium">{order.customerName || "Customer"}</div>
                    <div className="text-sm text-muted-foreground">
                      {order.productItems?.length || 0} items • {order.customerPlatform}
                    </div>
                  </div>
                  <div className="text-right mr-4">
                    <div className="font-semibold">
                      {order.currency} {parseFloat(order.total).toFixed(2)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <Badge 
                    variant={order.status === 'paid' ? 'default' : 'secondary'}
                    className={
                      order.status === 'paid' ? 'bg-chart-2/10 text-chart-2' :
                      order.status === 'pending' ? 'bg-chart-4/10 text-chart-4' :
                      'bg-muted'
                    }
                  >
                    {order.status}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <ShoppingCart className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No orders yet</h3>
              <p className="text-muted-foreground mb-4">
                Orders from WhatsApp and Instagram will appear here
              </p>
              <Button asChild>
                <Link href="/products">View Products</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
