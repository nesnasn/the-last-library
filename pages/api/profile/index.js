import { getDb } from "../../../lib/db";

export default function handler(req, res) {
  const db = getDb();

  // POST
  if (req.method === "POST") {
    const { id, shelves, mood, pace } = req.body;

    if (
  !id ||
  !Array.isArray(shelves) ||
  shelves.length === 0 ||
  !mood ||
  !["Fast", "Medium", "Slow"].includes(pace)
) {
  return res.status(400).json({
    success: false,
    message: "Invalid profile data",
  });
}

    db.prepare(`
      INSERT OR REPLACE INTO profiles
      (id, shelves, mood, pace, created_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(
      id,
      JSON.stringify(shelves),
      mood,
      pace,
      new Date().toISOString()
    );

    return res.status(200).json({
      success: true,
      message: "Profile saved successfully",
    });
  }

  // GET
  if (req.method === "GET") {
    const { id } = req.query;

    const profile = db
      .prepare("SELECT * FROM profiles WHERE id = ?")
      .get(id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    profile.shelves = JSON.parse(profile.shelves);

    return res.status(200).json({
      success: true,
      profile,
    });
  }

  return res.status(405).json({
    success: false,
    message: "Method not allowed",
  });
}