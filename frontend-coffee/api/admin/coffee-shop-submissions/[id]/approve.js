import {
  getSql,
  ensureSchemaAndSeed,
  normalizeFacilities,
  buildMapsUrl,
} from "../../../_lib/db.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ status: "error", message: "Method not allowed" });
  }

  const sql = getSql();
  if (!sql) {
    return res.status(503).json({
      status: "error",
      message: "Database online (DATABASE_URL) belum dikonfigurasi.",
    });
  }

  const id = Number(req.query?.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ status: "error", message: "Invalid submission ID." });
  }

  try {
    await ensureSchemaAndSeed(sql);
    const found = await sql`
      SELECT * FROM coffee_shop_submissions WHERE id = ${id} LIMIT 1
    `;
    if (found.length === 0) {
      return res.status(404).json({ status: "error", message: "Submission not found." });
    }

    const sub = found[0];
    const facilities = normalizeFacilities(sub.facilities);

    await sql`
      INSERT INTO coffee_shops (
        name, description, address, price, rating, image_url, latitude, longitude, facilities
      ) VALUES (
        ${sub.name},
        ${sub.description},
        ${sub.address},
        ${Number(sub.price)},
        ${Number(sub.rating)},
        ${sub.image_url},
        ${Number(sub.latitude)},
        ${Number(sub.longitude)},
        ${JSON.stringify(facilities)}::jsonb
      )
    `;

    await sql`
      UPDATE coffee_shop_submissions
      SET status = 'approved',
          admin_notes = 'Approved by admin.',
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
    `;

    return res.status(200).json({
      status: "success",
      message: "Submission approved and inserted into coffee_shops.",
      data: {
        id,
        status: "approved",
        maps_url: buildMapsUrl(sub.latitude, sub.longitude),
      },
    });
  } catch (error) {
    console.error("Error in approve submission:", error);
    return res.status(500).json({ status: "error", message: "Approval failed." });
  }
}
