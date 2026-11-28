import {
  getSql,
  ensureSchemaAndSeed,
  normalizeFacilities,
  buildMapsUrl,
} from "../../_lib/db.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ status: "error", message: "Method not allowed" });
  }

  const sql = getSql();
  if (!sql) {
    return res.status(200).json({
      status: "success",
      total: 0,
      data: [],
    });
  }

  try {
    await ensureSchemaAndSeed(sql);
    const rows = await sql`
      SELECT *
      FROM coffee_shop_submissions
      ORDER BY created_at DESC, id DESC
    `;

    const data = rows.map((item) => ({
      id: Number(item.id),
      name: item.name,
      description: item.description,
      address: item.address,
      price: Number(item.price),
      rating: Number(item.rating),
      image_url: item.image_url,
      latitude: Number(item.latitude),
      longitude: Number(item.longitude),
      maps_url: buildMapsUrl(item.latitude, item.longitude),
      facilities: normalizeFacilities(item.facilities),
      status: item.status,
      submitted_by: item.submitted_by,
      admin_notes: item.admin_notes,
      created_at: item.created_at,
      updated_at: item.updated_at,
    }));

    return res.status(200).json({
      status: "success",
      total: data.length,
      data,
    });
  } catch (error) {
    console.error("Error in GET /api/admin/coffee-shop-submissions:", error);
    return res.status(500).json({
      status: "error",
      message: "Failed to load submissions.",
    });
  }
}
