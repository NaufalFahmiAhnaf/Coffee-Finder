import { neon } from "@neondatabase/serverless";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SEED_PATH = join(__dirname, "cafe_data.json");

let cachedSeedData = null;

export function getSeedData() {
  if (!cachedSeedData) {
    const raw = readFileSync(SEED_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    cachedSeedData = parsed.map((item, idx) => ({
      id: idx + 1,
      name: item.name,
      description: item.description || null,
      address: item.address || null,
      price: Number(item.price || 0),
      rating: Number(item.rating || 0),
      image_url: item.image_url || null,
      latitude: Number(item.latitude),
      longitude: Number(item.longitude),
      facilities: item.facilities || {},
    }));
  }
  return cachedSeedData;
}

export function getDatabaseUrl() {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL ||
    ""
  ).trim();
}

export function getSql() {
  const url = getDatabaseUrl();
  if (!url) return null;
  return neon(url);
}

let schemaReadyPromise = null;

export async function ensureSchemaAndSeed(sql) {
  if (!sql) return false;
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS coffee_shops (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          description TEXT,
          address VARCHAR(255),
          price INTEGER NOT NULL,
          rating NUMERIC(3, 1) NOT NULL,
          image_url TEXT,
          latitude DOUBLE PRECISION NOT NULL,
          longitude DOUBLE PRECISION NOT NULL,
          facilities JSONB,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS coffee_shop_submissions (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          description TEXT,
          address VARCHAR(255),
          price INTEGER NOT NULL,
          rating DOUBLE PRECISION NOT NULL,
          image_url TEXT,
          latitude DOUBLE PRECISION NOT NULL,
          longitude DOUBLE PRECISION NOT NULL,
          facilities JSONB,
          status VARCHAR(50) NOT NULL DEFAULT 'pending',
          admin_notes TEXT,
          submitted_by VARCHAR(255),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `;

      const countRows = await sql`SELECT COUNT(*)::int AS total FROM coffee_shops`;
      const total = countRows[0]?.total ?? 0;

      if (total === 0) {
        const seed = getSeedData();
        for (const shop of seed) {
          await sql`
            INSERT INTO coffee_shops (
              name, description, address, price, rating, image_url, latitude, longitude, facilities
            ) VALUES (
              ${shop.name},
              ${shop.description},
              ${shop.address},
              ${shop.price},
              ${shop.rating},
              ${shop.image_url},
              ${shop.latitude},
              ${shop.longitude},
              ${JSON.stringify(shop.facilities)}::jsonb
            )
          `;
        }
      }
      return true;
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  return schemaReadyPromise;
}

export function normalizeFacilities(val) {
  if (!val) return {};
  if (typeof val === "string") {
    try {
      return JSON.parse(val);
    } catch {
      return {};
    }
  }
  return val;
}

export function parseJsonBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

export function buildMapsUrl(lat, lng) {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}
