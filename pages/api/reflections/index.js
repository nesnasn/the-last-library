let reflections = [];

export default function handler(req, res) {
  if (req.method === 'GET') {
    const { bookId } = req.query;
    const filtered = bookId
      ? reflections.filter((r) => String(r.bookId) === String(bookId))
      : reflections;
    return res.status(200).json(filtered);
  }

  if (req.method === 'POST') {
    const reflection = req.body;
    reflections.push(reflection);
    return res.status(201).json(reflection);
  }

  res.status(405).json({ message: 'Method not allowed' });
}