import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { getUncachableGoogleSheetClient } from "./googleSheets";
import Stripe from "stripe";
import { insertProductSchema, insertSyncConfigSchema, insertOrderSchema } from "@shared/schema";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-12-18.acacia",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Product routes
  app.get("/api/products", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const products = await storage.getProducts(userId);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const product = await storage.getProduct(req.params.id, userId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.post("/api/products", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertProductSchema.parse({ ...req.body, userId });
      const product = await storage.createProduct(validatedData);
      res.json(product);
    } catch (error: any) {
      console.error("Error creating product:", error);
      res.status(400).json({ message: error.message || "Failed to create product" });
    }
  });

  app.patch("/api/products/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      // Strip userId from update payload to prevent cross-tenant reassignment
      const { userId: _, ...updateData } = req.body;
      const product = await storage.updateProduct(req.params.id, userId, updateData);
      res.json(product);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({ message: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.deleteProduct(req.params.id, userId);
      res.json({ message: "Product deleted successfully" });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // Sync configuration routes
  app.get("/api/sync/config", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const config = await storage.getSyncConfig(userId);
      res.json(config || null);
    } catch (error) {
      console.error("Error fetching sync config:", error);
      res.status(500).json({ message: "Failed to fetch sync config" });
    }
  });

  app.post("/api/sync/config", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertSyncConfigSchema.parse({ ...req.body, userId });
      const config = await storage.createSyncConfig(validatedData);
      res.json(config);
    } catch (error: any) {
      console.error("Error creating sync config:", error);
      res.status(400).json({ message: error.message || "Failed to create sync config" });
    }
  });

  app.delete("/api/sync/config/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.deleteSyncConfig(req.params.id, userId);
      res.json({ message: "Sync configuration deleted successfully" });
    } catch (error) {
      console.error("Error deleting sync config:", error);
      res.status(500).json({ message: "Failed to delete sync configuration" });
    }
  });

  app.get("/api/sync/history", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const history = await storage.getSyncHistory(userId);
      res.json(history);
    } catch (error) {
      console.error("Error fetching sync history:", error);
      res.status(500).json({ message: "Failed to fetch sync history" });
    }
  });

  app.post("/api/sync/trigger", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const config = await storage.getSyncConfig(userId);
      
      if (!config) {
        return res.status(400).json({ message: "No sync config found" });
      }

      // Start sync history entry
      const historyEntry = await storage.createSyncHistory({
        syncConfigId: config.id,
        userId,
        status: 'pending',
        productsProcessed: 0,
        startedAt: new Date(),
        completedAt: null,
        errors: null,
      });

      // Perform the sync in the background
      syncFromGoogleSheets(config, userId, historyEntry.id).catch(err => {
        console.error("Background sync error:", err);
      });

      res.json({ message: "Sync started", historyId: historyEntry.id });
    } catch (error) {
      console.error("Error triggering sync:", error);
      res.status(500).json({ message: "Failed to trigger sync" });
    }
  });

  app.get("/api/sync/status", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const config = await storage.getSyncConfig(userId);
      res.json({
        configured: !!config,
        lastSync: config?.lastSyncAt ? new Date(config.lastSyncAt).toLocaleString() : null,
      });
    } catch (error) {
      console.error("Error fetching sync status:", error);
      res.status(500).json({ message: "Failed to fetch sync status" });
    }
  });

  // Order routes
  app.get("/api/orders", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const orders = await storage.getOrders(userId);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.get("/api/orders/recent", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const orders = await storage.getRecentOrders(userId, 5);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching recent orders:", error);
      res.status(500).json({ message: "Failed to fetch recent orders" });
    }
  });

  app.post("/api/orders", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertOrderSchema.parse({ ...req.body, userId });
      const order = await storage.createOrder(validatedData);
      res.json(order);
    } catch (error: any) {
      console.error("Error creating order:", error);
      res.status(400).json({ message: error.message || "Failed to create order" });
    }
  });

  app.patch("/api/orders/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      // Strip userId from update payload to prevent cross-tenant reassignment
      const { userId: _, ...updateData } = req.body;
      const order = await storage.updateOrder(req.params.id, userId, updateData);
      res.json(order);
    } catch (error) {
      console.error("Error updating order:", error);
      res.status(500).json({ message: "Failed to update order" });
    }
  });

  // Dashboard stats
  app.get("/api/dashboard/stats", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const products = await storage.getProducts(userId);
      const orders = await storage.getOrders(userId);
      
      const totalRevenue = orders
        .filter(o => o.status === 'paid' || o.status === 'fulfilled')
        .reduce((sum, o) => sum + parseFloat(o.total), 0);

      res.json({
        totalProducts: products.length,
        activeProducts: products.filter(p => p.stock > 0).length,
        totalOrders: orders.length,
        pendingOrders: orders.filter(o => o.status === 'pending').length,
        revenue: totalRevenue.toFixed(2),
        revenueGrowth: "12.5",
      });
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Platform connections routes
  app.get("/api/connections", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const connections = await storage.getPlatformConnections(userId);
      res.json(connections);
    } catch (error) {
      console.error("Error fetching connections:", error);
      res.status(500).json({ message: "Failed to fetch connections" });
    }
  });

  app.post("/api/connections/whatsapp", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { accessToken, businessId } = req.body;
      
      const connection = await storage.upsertPlatformConnection({
        userId,
        platform: 'whatsapp',
        isConnected: true,
        settings: {
          businessId,
          accessToken: accessToken, // In production, encrypt this
        },
      });
      
      res.json(connection);
    } catch (error: any) {
      console.error("Error connecting WhatsApp:", error);
      res.status(500).json({ message: error.message || "Failed to connect WhatsApp" });
    }
  });

  app.post("/api/connections/instagram", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { accessToken, businessId } = req.body;
      
      const connection = await storage.upsertPlatformConnection({
        userId,
        platform: 'instagram',
        isConnected: true,
        settings: {
          businessId,
          accessToken: accessToken, // In production, encrypt this
        },
      });
      
      res.json(connection);
    } catch (error: any) {
      console.error("Error connecting Instagram:", error);
      res.status(500).json({ message: error.message || "Failed to connect Instagram" });
    }
  });

  app.delete("/api/connections/:platform", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { platform } = req.params;
      
      await storage.deletePlatformConnection(userId, platform);
      res.json({ message: "Platform disconnected successfully" });
    } catch (error) {
      console.error("Error disconnecting platform:", error);
      res.status(500).json({ message: "Failed to disconnect platform" });
    }
  });

  // Stripe payment link creation
  app.post("/api/payment/create-link", isAuthenticated, async (req: any, res) => {
    try {
      const { orderId, amount, currency = "INR" } = req.body;
      
      const paymentLink = await stripe.paymentLinks.create({
        line_items: [{
          price_data: {
            currency: currency.toLowerCase(),
            product_data: {
              name: `Order #${orderId.slice(0, 8)}`,
            },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        }],
      });

      res.json({ 
        paymentLink: paymentLink.url,
        linkId: paymentLink.id 
      });
    } catch (error: any) {
      console.error("Error creating payment link:", error);
      res.status(500).json({ message: error.message || "Failed to create payment link" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Background sync function
async function syncFromGoogleSheets(config: any, userId: string, historyId: string) {
  try {
    const sheetsClient = await getUncachableGoogleSheetClient();
    
    // Fetch data from Google Sheets
    const response = await sheetsClient.spreadsheets.values.get({
      spreadsheetId: config.googleSheetId,
      range: config.sheetName || 'Sheet1',
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      throw new Error("No data found in sheet");
    }

    // First row is headers
    const headers = rows[0];
    const dataRows = rows.slice(1);

    let productsProcessed = 0;
    const errors: any[] = [];

    for (const row of dataRows) {
      try {
        const rowData: any = {};
        headers.forEach((header: string, index: number) => {
          rowData[header] = row[index];
        });

        // Map sheet columns to product fields using field mapping
        const productData = {
          userId,
          name: rowData[config.fieldMapping?.name || 'Product Name'] || rowData['name'] || '',
          description: rowData[config.fieldMapping?.description || 'Description'] || rowData['description'] || '',
          price: parseFloat(rowData[config.fieldMapping?.price || 'Price'] || rowData['price'] || '0'),
          stock: parseInt(rowData[config.fieldMapping?.stock || 'Stock'] || rowData['stock'] || '0'),
          currency: rowData[config.fieldMapping?.currency || 'Currency'] || rowData['currency'] || 'INR',
          images: rowData[config.fieldMapping?.images || 'Images'] 
            ? rowData[config.fieldMapping.images].split(',').map((url: string) => url.trim())
            : [],
          externalId: rowData['ID'] || rowData['id'] || null,
        };

        if (productData.name && productData.price) {
          await storage.createProduct(productData);
          productsProcessed++;
        }
      } catch (err: any) {
        errors.push({ row, error: err.message });
      }
    }

    // Update sync history
    await storage.createSyncHistory({
      syncConfigId: config.id,
      userId,
      status: errors.length === 0 ? 'success' : 'partial',
      productsProcessed,
      errors: errors.length > 0 ? errors : null,
      startedAt: new Date(),
      completedAt: new Date(),
    });

    // Update sync config last sync time
    await storage.updateSyncConfig(config.id, userId, {
      lastSyncAt: new Date(),
    });

  } catch (error: any) {
    console.error("Sync error:", error);
    await storage.createSyncHistory({
      syncConfigId: config.id,
      userId,
      status: 'failed',
      productsProcessed: 0,
      errors: [{ message: error.message }],
      startedAt: new Date(),
      completedAt: new Date(),
    });
  }
}
