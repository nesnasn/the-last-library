import { books } from "../../../lib/books";
import { recommendBooks } from "../../../lib/recommend";

export default function handler(req, res) {
  const profile = {
    genres: ["Fantasy"],
    mood: "Escape",
    pace: "Slow",
    favorites: []
  };

  const recommendations = recommendBooks(profile, books);

  res.status(200).json(recommendations);
}