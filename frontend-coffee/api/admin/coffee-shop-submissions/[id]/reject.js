import {
  getSql,
  ensureSchemaAndSeed,
  parseJsonBody,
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
      SELECT id, latitude, longitude FROM coffee_shop_submissions WHERE id = ${id} LIMIT 1
    `;
    if (found.length === 0) {
      return res.status(404).json({ status: "error", message: "Submission not found." });
    }

    const body = parseJsonBody(req);
    const adminNotes =
      typeof body.admin_notes === "string" && body.admin_notes.trim()
        ? body.admin_notes.trim()
        : "Rejected by admin.";

    await sql`
      UPDATE coffee_shop_submissions
      SET status = 'rejected',
          admin_notes = ${adminNotes},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
    `;

    return res.status(200).json({
      status: "success",
      message: "Submission rejected.",
      data: {
        id,
        status: "rejected",
        maps_url: buildMapsUrl(found[0].latitude, found[0].longitude),
      },
    });
  } catch (error) {
    console.error("Error in reject submission:", error);
    return res.status(500).json({ status: "error", message: "Rejection failed." });
  }
}
