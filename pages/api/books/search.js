export default async function handler(req, res) {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({
      error: "Search query is required",
    });
  }

  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
    );

    const data = await response.json();

    const books = data.docs.slice(0, 10).map((book) => ({
      title: book.title,
      author: book.author_name?.[0] || "Unknown Author",
      year: book.first_publish_year || "Unknown",
      cover: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : "/covers/default-book.jpg",
    }));

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch books",
    });
  }
}