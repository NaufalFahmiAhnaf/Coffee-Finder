import {
  getSql,
  ensureSchemaAndSeed,
  parseJsonBody,
  buildMapsUrl,
} from "./_lib/db.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ status: "error", message: "Method not allowed" });
  }

  const sql = getSql();
  if (!sql) {
    return res.status(503).json({
      status: "error",
      message: "Database online (DATABASE_URL) belum dikonfigurasi di server.",
    });
  }

  try {
    await ensureSchemaAndSeed(sql);
    const body = parseJsonBody(req);

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const price = Number(body.price);
    const rating = Number(body.rating);
    const latitude = Number(body.latitude);
    const longitude = Number(body.longitude);

    if (
      !name ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isFinite(rating) ||
      rating < 0 ||
      rating > 5 ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      return res.status(422).json({
        status: "error",
        message: "Data kedai tidak valid. Pastikan nama, harga, rating (0-5), dan koordinat terisi benar.",
      });
    }

    const description = typeof body.description === "string" ? body.description.trim() || null : null;
    const address = typeof body.address === "string" ? body.address.trim() || null : null;
    const imageUrl = typeof body.image_url === "string" ? body.image_url.trim() || null : null;
    const submittedBy = typeof body.submitted_by === "string" ? body.submitted_by.trim() || null : null;
    const facilities = body.facilities && typeof body.facilities === "object" ? body.facilities : null;

    const inserted = await sql`
      INSERT INTO coffee_shop_submissions (
        name, description, address, price, rating, image_url, latitude, longitude, facilities, status, submitted_by
      ) VALUES (
        ${name},
        ${description},
        ${address},
        ${Math.round(price)},
        ${rating},
        ${imageUrl},
        ${latitude},
        ${longitude},
        ${facilities ? JSON.stringify(facilities) : null}::jsonb,
        'pending',
        ${submittedBy}
      )
      RETURNING id, name, status, latitude, longitude
    `;

    const row = inserted[0];
    return res.status(201).json({
      status: "success",
      message: "Coffee shop request submitted successfully.",
      data: {
        id: Number(row.id),
        name: row.name,
        status: row.status,
        maps_url: buildMapsUrl(row.latitude, row.longitude),
      },
    });
  } catch (error) {
    console.error("Error in POST /api/coffee-shop-submissions:", error);
    return res.status(500).json({
      status: "error",
      message: "Failed to submit coffee shop request.",
    });
  }
}
