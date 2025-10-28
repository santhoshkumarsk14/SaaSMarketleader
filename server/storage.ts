// From javascript_log_in_with_replit and javascript_database blueprints
import {
  users,
  products,
  syncConfigs,
  syncHistory,
  catalogs,
  orders,
  platformConnections,
  type User,
  type UpsertUser,
  type Product,
  type InsertProduct,
  type SyncConfig,
  type InsertSyncConfig,
  type SyncHistory,
  type Catalog,
  type InsertCatalog,
  type Order,
  type InsertOrder,
  type PlatformConnection,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Product operations
  getProducts(userId: string): Promise<Product[]>;
  getProduct(id: string, userId: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, userId: string, product: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string, userId: string): Promise<void>;
  
  // Sync config operations
  getSyncConfig(userId: string): Promise<SyncConfig | undefined>;
  createSyncConfig(config: InsertSyncConfig): Promise<SyncConfig>;
  updateSyncConfig(id: string, userId: string, config: Partial<InsertSyncConfig>): Promise<SyncConfig>;
  deleteSyncConfig(id: string, userId: string): Promise<void>;
  
  // Sync history operations
  getSyncHistory(userId: string): Promise<SyncHistory[]>;
  createSyncHistory(history: Omit<SyncHistory, 'id'>): Promise<SyncHistory>;
  
  // Catalog operations
  getCatalogs(userId: string): Promise<Catalog[]>;
  createCatalog(catalog: InsertCatalog): Promise<Catalog>;
  
  // Order operations
  getOrders(userId: string): Promise<Order[]>;
  getRecentOrders(userId: string, limit: number): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, userId: string, order: Partial<InsertOrder>): Promise<Order>;
  
  // Platform connections
  getPlatformConnections(userId: string): Promise<PlatformConnection[]>;
  upsertPlatformConnection(connection: any): Promise<PlatformConnection>;
  deletePlatformConnection(userId: string, platform: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Product operations
  async getProducts(userId: string): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.userId, userId)).orderBy(desc(products.createdAt));
  }

  async getProduct(id: string, userId: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id).and(eq(products.userId, userId)));
    return product;
  }

  async createProduct(productData: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(productData).returning();
    return product;
  }

  async updateProduct(id: string, userId: string, productData: Partial<InsertProduct>): Promise<Product> {
    const [product] = await db
      .update(products)
      .set({ ...productData, updatedAt: new Date() })
      .where(eq(products.id, id).and(eq(products.userId, userId)))
      .returning();
    return product;
  }

  async deleteProduct(id: string, userId: string): Promise<void> {
    await db.delete(products).where(eq(products.id, id).and(eq(products.userId, userId)));
  }

  // Sync config operations
  async getSyncConfig(userId: string): Promise<SyncConfig | undefined> {
    const [config] = await db.select().from(syncConfigs).where(eq(syncConfigs.userId, userId));
    return config;
  }

  async createSyncConfig(configData: InsertSyncConfig): Promise<SyncConfig> {
    const [config] = await db.insert(syncConfigs).values(configData).returning();
    return config;
  }

  async updateSyncConfig(id: string, userId: string, configData: Partial<InsertSyncConfig>): Promise<SyncConfig> {
    const [config] = await db
      .update(syncConfigs)
      .set({ ...configData, updatedAt: new Date() })
      .where(eq(syncConfigs.id, id).and(eq(syncConfigs.userId, userId)))
      .returning();
    return config;
  }

  async deleteSyncConfig(id: string, userId: string): Promise<void> {
    await db.delete(syncConfigs).where(eq(syncConfigs.id, id).and(eq(syncConfigs.userId, userId)));
  }

  // Sync history operations
  async getSyncHistory(userId: string): Promise<SyncHistory[]> {
    return await db
      .select()
      .from(syncHistory)
      .where(eq(syncHistory.userId, userId))
      .orderBy(desc(syncHistory.startedAt))
      .limit(10);
  }

  async createSyncHistory(historyData: Omit<SyncHistory, 'id'>): Promise<SyncHistory> {
    const [history] = await db.insert(syncHistory).values(historyData as any).returning();
    return history;
  }

  // Catalog operations
  async getCatalogs(userId: string): Promise<Catalog[]> {
    return await db.select().from(catalogs).where(eq(catalogs.userId, userId));
  }

  async createCatalog(catalogData: InsertCatalog): Promise<Catalog> {
    const [catalog] = await db.insert(catalogs).values(catalogData).returning();
    return catalog;
  }

  // Order operations
  async getOrders(userId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
  }

  async getRecentOrders(userId: string, limit: number): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.createdAt))
      .limit(limit);
  }

  async createOrder(orderData: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(orderData).returning();
    return order;
  }

  async updateOrder(id: string, userId: string, orderData: Partial<InsertOrder>): Promise<Order> {
    const [order] = await db
      .update(orders)
      .set({ ...orderData, updatedAt: new Date() })
      .where(eq(orders.id, id).and(eq(orders.userId, userId)))
      .returning();
    return order;
  }

  // Platform connections
  async getPlatformConnections(userId: string): Promise<PlatformConnection[]> {
    return await db.select().from(platformConnections).where(eq(platformConnections.userId, userId));
  }

  async upsertPlatformConnection(connectionData: any): Promise<PlatformConnection> {
    const [connection] = await db
      .insert(platformConnections)
      .values(connectionData)
      .onConflictDoUpdate({
        target: [platformConnections.userId, platformConnections.platform],
        set: {
          isConnected: connectionData.isConnected,
          settings: connectionData.settings,
          updatedAt: new Date(),
        },
      })
      .returning();
    return connection;
  }

  async deletePlatformConnection(userId: string, platform: string): Promise<void> {
    await db
      .delete(platformConnections)
      .where(eq(platformConnections.userId, userId).and(eq(platformConnections.platform, platform)));
  }
}

export const storage = new DatabaseStorage();
