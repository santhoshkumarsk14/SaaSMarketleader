import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { SiGooglesheets } from "react-icons/si";

export default function SyncConfig() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [sheetUrl, setSheetUrl] = useState("");
  const [sheetName, setSheetName] = useState("");
  const [syncInterval, setSyncInterval] = useState("900");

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

  const { data: syncConfig, isLoading } = useQuery({
    queryKey: ["/api/sync/config"],
  });

  const { data: syncHistory } = useQuery({
    queryKey: ["/api/sync/history"],
  });

  const createConfigMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/sync/config", data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sync/config"] });
      toast({
        title: "Sync configured",
        description: "Your Google Sheets sync has been set up successfully.",
      });
      setSheetUrl("");
      setSheetName("");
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
        description: error.message || "Failed to configure sync.",
        variant: "destructive",
      });
    },
  });

  const syncNowMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/sync/trigger");
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sync/history"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Sync started",
        description: "Your products are being synced from Google Sheets.",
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
        description: "Failed to start sync.",
        variant: "destructive",
      });
    },
  });

  const deleteConfigMutation = useMutation({
    mutationFn: async () => {
      if (!syncConfig?.id) return;
      const response = await apiRequest("DELETE", `/api/sync/config/${syncConfig.id}`);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sync/config"] });
      toast({
        title: "Configuration deleted",
        description: "You can now set up a new sync configuration.",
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
        description: "Failed to delete configuration.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const extractSheetId = (url: string) => {
      const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      return match ? match[1] : url;
    };

    const sheetId = extractSheetId(sheetUrl);
    
    createConfigMutation.mutate({
      googleSheetId: sheetId,
      sheetName: sheetName || "Sheet1",
      syncInterval: parseInt(syncInterval),
      fieldMapping: {
        name: "Product Name",
        description: "Description",
        price: "Price",
        stock: "Stock",
        currency: "Currency",
        images: "Images",
      },
    });
  };

  if (authLoading || isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Google Sheets Sync</h1>
        <p className="text-muted-foreground">Configure automatic inventory synchronization</p>
      </div>

      {/* Configuration Form */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SiGooglesheets className="w-5 h-5 text-[#0F9D58]" />
              Sync Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!syncConfig ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="sheet-url">Google Sheet URL</Label>
                  <Input
                    id="sheet-url"
                    placeholder="https://docs.google.com/spreadsheets/d/..."
                    value={sheetUrl}
                    onChange={(e) => setSheetUrl(e.target.value)}
                    required
                    data-testid="input-sheet-url"
                  />
                  <p className="text-xs text-muted-foreground">
                    Paste the URL of your Google Sheet containing product data
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sheet-name">Sheet Name (Optional)</Label>
                  <Input
                    id="sheet-name"
                    placeholder="Sheet1"
                    value={sheetName}
                    onChange={(e) => setSheetName(e.target.value)}
                    data-testid="input-sheet-name"
                  />
                  <p className="text-xs text-muted-foreground">
                    Leave blank to use the first sheet
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sync-interval">Sync Frequency</Label>
                  <Select value={syncInterval} onValueChange={setSyncInterval}>
                    <SelectTrigger id="sync-interval" data-testid="select-sync-interval">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="300">Every 5 minutes</SelectItem>
                      <SelectItem value="900">Every 15 minutes</SelectItem>
                      <SelectItem value="1800">Every 30 minutes</SelectItem>
                      <SelectItem value="3600">Every hour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={createConfigMutation.isPending}
                  data-testid="button-configure-sync"
                >
                  {createConfigMutation.isPending ? "Configuring..." : "Configure Sync"}
                </Button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 p-4 bg-chart-2/10 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-chart-2" />
                  <span className="font-medium text-chart-2">Sync Active</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Sheet ID</div>
                    <div className="font-mono text-sm">{syncConfig.googleSheetId}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Sheet Name</div>
                    <div>{syncConfig.sheetName || "Default"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Sync Interval</div>
                    <div>{Math.floor(syncConfig.syncInterval / 60)} minutes</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Last Sync</div>
                    <div>
                      {syncConfig.lastSyncAt 
                        ? new Date(syncConfig.lastSyncAt).toLocaleString()
                        : "Never"}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    className="w-full"
                    onClick={() => syncNowMutation.mutate()}
                    disabled={syncNowMutation.isPending}
                    data-testid="button-sync-now"
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${syncNowMutation.isPending ? 'animate-spin' : ''}`} />
                    {syncNowMutation.isPending ? "Syncing..." : "Sync Now"}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      if (confirm("Are you sure you want to reconfigure? This will delete your current sync settings.")) {
                        deleteConfigMutation.mutate();
                      }
                    }}
                    disabled={deleteConfigMutation.isPending}
                    data-testid="button-edit-config"
                  >
                    {deleteConfigMutation.isPending ? "Deleting..." : "Edit Configuration"}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sync History */}
        <Card>
          <CardHeader>
            <CardTitle>Sync History</CardTitle>
          </CardHeader>
          <CardContent>
            {!syncHistory || syncHistory.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <RefreshCw className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No sync history yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {syncHistory.map((entry: any) => (
                  <div key={entry.id} className="p-3 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {entry.status === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-chart-2" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-destructive" />
                        )}
                        <Badge 
                          variant={entry.status === 'success' ? 'secondary' : 'destructive'}
                          className={entry.status === 'success' ? 'bg-chart-2/10 text-chart-2' : ''}
                        >
                          {entry.status}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(entry.completedAt || entry.startedAt).toLocaleTimeString()}
                      </div>
                    </div>
                    <div className="text-sm">
                      {entry.productsProcessed} products processed
                    </div>
                    {entry.errors && (
                      <div className="text-xs text-destructive mt-1">
                        {JSON.stringify(entry.errors)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Setup Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Setup Instructions</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none">
          <ol className="space-y-3 text-sm">
            <li>
              <strong>Create a Google Sheet</strong> with the following columns:
              <ul className="mt-2 space-y-1 text-muted-foreground">
                <li>Product Name</li>
                <li>Description</li>
                <li>Price</li>
                <li>Stock</li>
                <li>Currency (optional, defaults to INR)</li>
                <li>Images (comma-separated URLs)</li>
              </ul>
            </li>
            <li>
              <strong>Make the sheet accessible:</strong> Share the sheet with "Anyone with the link can view" permissions
            </li>
            <li>
              <strong>Copy the sheet URL</strong> from your browser's address bar
            </li>
            <li>
              <strong>Paste it above</strong> and configure your sync settings
            </li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
