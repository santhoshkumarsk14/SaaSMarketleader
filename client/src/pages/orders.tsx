import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ExternalLink } from "lucide-react";
import { SiWhatsapp, SiInstagram } from "react-icons/si";
import type { Order } from "@shared/schema";

export default function Orders() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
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
  }, [isAuthenticated, authLoading, toast]);

  const { data: orders, isLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  if (authLoading || isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-chart-2/10 text-chart-2';
      case 'fulfilled':
        return 'bg-chart-2/10 text-chart-2';
      case 'pending':
        return 'bg-chart-4/10 text-chart-4';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted';
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'whatsapp':
        return <SiWhatsapp className="w-4 h-4 text-[#25D366]" />;
      case 'instagram':
        return <SiInstagram className="w-4 h-4 text-[#E4405F]" />;
      default:
        return <ShoppingCart className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Orders</h1>
        <p className="text-muted-foreground">Track orders from WhatsApp and Instagram</p>
      </div>

      {/* Orders List */}
      {!orders || orders.length === 0 ? (
        <Card>
          <CardContent className="p-12">
            <div className="text-center">
              <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                When customers place orders via WhatsApp or Instagram, they'll appear here.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b bg-muted/30">
                  <tr>
                    <th className="text-left p-4 font-medium text-sm">Order ID</th>
                    <th className="text-left p-4 font-medium text-sm">Customer</th>
                    <th className="text-left p-4 font-medium text-sm">Platform</th>
                    <th className="text-left p-4 font-medium text-sm">Items</th>
                    <th className="text-left p-4 font-medium text-sm">Total</th>
                    <th className="text-left p-4 font-medium text-sm">Status</th>
                    <th className="text-left p-4 font-medium text-sm">Date</th>
                    <th className="text-right p-4 font-medium text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b hover-elevate" data-testid={`row-order-${order.id}`}>
                      <td className="p-4">
                        <div className="font-mono text-sm">{order.id.slice(0, 8)}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">{order.customerName || "Customer"}</div>
                        <div className="text-sm text-muted-foreground">{order.customerId}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {getPlatformIcon(order.customerPlatform)}
                          <span className="capitalize">{order.customerPlatform}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm">
                          {Array.isArray(order.productItems) ? order.productItems.length : 0} items
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-semibold">
                          {order.currency} {parseFloat(order.total).toFixed(2)}
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant="secondary" className={getStatusColor(order.status || 'pending')}>
                          {order.status}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <div className="text-sm">
                          {new Date(order.createdAt || '').toLocaleDateString()}
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        {order.stripePaymentLink && (
                          <Button variant="ghost" size="sm" asChild>
                            <a href={order.stripePaymentLink} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
