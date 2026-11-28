import {
  getSql,
  getSeedData,
  ensureSchemaAndSeed,
  normalizeFacilities,
} from "./_lib/db.js";

function filterAndSortShops(items, query) {
  let filtered = [...items];

  const q = typeof query.q === "string" ? query.q.trim().toLowerCase() : "";
  if (q) {
    filtered = filtered.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.address || "").toLowerCase().includes(q)
    );
  }

  const rawFacilities = query["facilities[]"] ?? query.facilities;
  if (rawFacilities) {
    const reqFacilities = (
      Array.isArray(rawFacilities)
        ? rawFacilities
        : String(rawFacilities).split(",")
    ).filter(Boolean);

    if (reqFacilities.length > 0) {
      filtered = filtered.filter((item) =>
        reqFacilities.every((fac) => Boolean(item.facilities?.[fac]))
      );
    }
  }

  if (query.max_price) {
    const maxPrice = Number(query.max_price);
    if (!Number.isNaN(maxPrice) && maxPrice > 0) {
      filtered = filtered.filter((item) => item.price <= maxPrice);
    }
  }

  const sortBy = query.sort_by;
  if (sortBy === "price_asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price_desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return filtered;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ status: "error", message: "Method not allowed" });
  }

  try {
    const sql = getSql();
    let shops = null;
    let source = "neon_postgres";

    if (sql) {
      try {
        await ensureSchemaAndSeed(sql);
        const rows = await sql`
          SELECT id, name, description, address, latitude, longitude, rating, price, facilities, image_url
          FROM coffee_shops
          ORDER BY id ASC
        `;
        shops = rows.map((row) => ({
          id: Number(row.id),
          name: row.name,
          description: row.description || null,
          address: row.address || null,
          latitude: Number(row.latitude),
          longitude: Number(row.longitude),
          rating: Number(row.rating),
          price: Number(row.price),
          facilities: normalizeFacilities(row.facilities),
          image_url: row.image_url || null,
        }));
      } catch (dbErr) {
        console.error("Neon query failed, falling back to static seed:", dbErr.message);
        shops = getSeedData();
        source = "static_fallback";
      }
    } else {
      shops = getSeedData();
      source = "static_seed";
    }

    const result = filterAndSortShops(shops, req.query || {});
    return res.status(200).json({
      status: "success",
      source,
      total: result.length,
      data: result,
    });
  } catch (error) {
    console.error("Error in GET /api/coffee-shops:", error);
    return res.status(500).json({
      status: "error",
      message: "Failed to load coffee shops.",
    });
  }
}
