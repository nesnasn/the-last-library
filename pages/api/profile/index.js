import { getDb } from "../../../lib/db";

export default function handler(req, res) {
  const db = getDb();

  if (req.method === "POST") {
    const {
      id,
      shelves,
      mood,
      pace,
    } = req.body;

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
      message: "Profile saved successfully",
    });
  }

  return res.status(405).json({
    message: "Method not allowed",
  });
}