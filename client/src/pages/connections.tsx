import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, ExternalLink } from "lucide-react";
import { SiWhatsapp, SiInstagram } from "react-icons/si";

export default function Connections() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [whatsappToken, setWhatsappToken] = useState("");
  const [whatsappBusinessId, setWhatsappBusinessId] = useState("");
  const [instagramToken, setInstagramToken] = useState("");
  const [instagramBusinessId, setInstagramBusinessId] = useState("");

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

  const { data: connections, isLoading } = useQuery({
    queryKey: ["/api/connections"],
  });

  const connectWhatsAppMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/connections/whatsapp", data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/connections"] });
      toast({
        title: "WhatsApp Connected",
        description: "Your WhatsApp Business account has been connected successfully.",
      });
      setWhatsappToken("");
      setWhatsappBusinessId("");
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: error.message || "Failed to connect WhatsApp.",
        variant: "destructive",
      });
    },
  });

  const connectInstagramMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/connections/instagram", data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/connections"] });
      toast({
        title: "Instagram Connected",
        description: "Your Instagram Business account has been connected successfully.",
      });
      setInstagramToken("");
      setInstagramBusinessId("");
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: error.message || "Failed to connect Instagram.",
        variant: "destructive",
      });
    },
  });

  const disconnectMutation = useMutation({
    mutationFn: async (platform: string) => {
      const response = await apiRequest("DELETE", `/api/connections/${platform}`);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/connections"] });
      toast({
        title: "Disconnected",
        description: "Platform has been disconnected successfully.",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: "Failed to disconnect platform.",
        variant: "destructive",
      });
    },
  });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    connectWhatsAppMutation.mutate({
      accessToken: whatsappToken,
      businessId: whatsappBusinessId,
    });
  };

  const handleInstagramSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    connectInstagramMutation.mutate({
      accessToken: instagramToken,
      businessId: instagramBusinessId,
    });
  };

  if (authLoading || isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const whatsappConnection = connections?.find((c: any) => c.platform === 'whatsapp');
  const instagramConnection = connections?.find((c: any) => c.platform === 'instagram');

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Platform Connections</h1>
        <p className="text-muted-foreground">Connect your WhatsApp and Instagram accounts</p>
      </div>

      {/* WhatsApp Connection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SiWhatsapp className="w-6 h-6 text-[#25D366]" />
            WhatsApp Business
          </CardTitle>
          <CardDescription>
            Connect your WhatsApp Business account to sell products via WhatsApp
          </CardDescription>
        </CardHeader>
        <CardContent>
          {whatsappConnection?.isConnected ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-4 bg-chart-2/10 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="font-medium text-chart-2">Connected</span>
              </div>
              <div className="space-y-2">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Business ID</div>
                  <div className="font-mono text-sm">{whatsappConnection.settings?.businessId || 'N/A'}</div>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  if (confirm("Are you sure you want to disconnect WhatsApp?")) {
                    disconnectMutation.mutate('whatsapp');
                  }
                }}
                disabled={disconnectMutation.isPending}
              >
                Disconnect
              </Button>
            </div>
          ) : (
            <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="whatsapp-token">Access Token</Label>
                <Input
                  id="whatsapp-token"
                  type="password"
                  placeholder="Enter your WhatsApp Business API token"
                  value={whatsappToken}
                  onChange={(e) => setWhatsappToken(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsapp-business-id">Business Account ID</Label>
                <Input
                  id="whatsapp-business-id"
                  placeholder="Enter your WhatsApp Business Account ID"
                  value={whatsappBusinessId}
                  onChange={(e) => setWhatsappBusinessId(e.target.value)}
                  required
                />
              </div>
              <div className="flex items-start gap-2 p-3 bg-muted rounded-lg text-sm">
                <ExternalLink className="w-4 h-4 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">How to get your credentials:</p>
                  <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                    <li>Go to Meta Business Suite</li>
                    <li>Navigate to WhatsApp Business Settings</li>
                    <li>Generate an access token and copy your Business Account ID</li>
                  </ol>
                </div>
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={connectWhatsAppMutation.isPending}
              >
                {connectWhatsAppMutation.isPending ? "Connecting..." : "Connect WhatsApp"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>

      {/* Instagram Connection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SiInstagram className="w-6 h-6 text-[#E4405F]" />
            Instagram Business
          </CardTitle>
          <CardDescription>
            Connect your Instagram Business account to sell products via Instagram
          </CardDescription>
        </CardHeader>
        <CardContent>
          {instagramConnection?.isConnected ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-4 bg-chart-2/10 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="font-medium text-chart-2">Connected</span>
              </div>
              <div className="space-y-2">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Business Account ID</div>
                  <div className="font-mono text-sm">{instagramConnection.settings?.businessId || 'N/A'}</div>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  if (confirm("Are you sure you want to disconnect Instagram?")) {
                    disconnectMutation.mutate('instagram');
                  }
                }}
                disabled={disconnectMutation.isPending}
              >
                Disconnect
              </Button>
            </div>
          ) : (
            <form onSubmit={handleInstagramSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="instagram-token">Access Token</Label>
                <Input
                  id="instagram-token"
                  type="password"
                  placeholder="Enter your Instagram Graph API token"
                  value={instagramToken}
                  onChange={(e) => setInstagramToken(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram-business-id">Instagram Business Account ID</Label>
                <Input
                  id="instagram-business-id"
                  placeholder="Enter your Instagram Business Account ID"
                  value={instagramBusinessId}
                  onChange={(e) => setInstagramBusinessId(e.target.value)}
                  required
                />
              </div>
              <div className="flex items-start gap-2 p-3 bg-muted rounded-lg text-sm">
                <ExternalLink className="w-4 h-4 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">How to get your credentials:</p>
                  <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                    <li>Go to Meta Business Suite</li>
                    <li>Connect your Instagram Business account to a Facebook Page</li>
                    <li>Generate an access token via Graph API Explorer</li>
                    <li>Copy your Instagram Business Account ID</li>
                  </ol>
                </div>
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={connectInstagramMutation.isPending}
              >
                {connectInstagramMutation.isPending ? "Connecting..." : "Connect Instagram"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
