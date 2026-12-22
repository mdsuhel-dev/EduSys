import { Kysely, PostgresDialect, Generated } from "kysely";
import { LRUCache } from "lru-cache";
import { Pool } from "pg";
import config from "./config.js";

// 1. Define your static tables (add/rename as you build them)
export interface DynamicTableRegistry {
  id: Generated<string>;
  table_name: string;
  created_at: Generated<Date>;
}

// 2. Hybrid Database type: strict for static tables, flexible for dynamic ones
export interface Database {
  dynamic_tables: DynamicTableRegistry; // Placeholder until you create your static table
  [tableName: string]: Record<string, any>;
}

const DATABASE_URL = config.DATABASE_URL;
const MAX_CACHED_POOLS = 5; // Easy to adjust later

// 3. LRU Cache that automatically closes evicted database pools
export const poolCache = new LRUCache<string, Kysely<Database>>({
  max: MAX_CACHED_POOLS,
  dispose: async (db, databaseName) => {
    try {
      await db.destroy();
      console.log(`Closed idle pool for database: ${databaseName}`);
    } catch (err) {
      console.error(`Error closing pool for ${databaseName}:`, err);
    }
  },
});

export const getDatabaseInstance = (databaseName: string): Kysely<Database> => {
  if (!databaseName) {
    throw new Error("Database name is required");
  }

  if (!DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }

  // Return cached instance (marks it as recently used)
  const cachedDb = poolCache.get(databaseName);
  if (cachedDb) {
    return cachedDb;
  }

  const connectionString = `${DATABASE_URL.replace(/\/$/, "")}/${databaseName}`;

  const pool = new Pool({
    connectionString,
    max: 3,
    idleTimeoutMillis: 15000,
    connectionTimeoutMillis: 5000,
  });

  pool.on("error", (err) => {
    console.error(`PostgreSQL pool error [${databaseName}]:`, err);
  });

  const db = new Kysely<Database>({
    dialect: new PostgresDialect({ pool }),
  });

  poolCache.set(databaseName, db);
  return db;
};
