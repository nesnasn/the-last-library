// Mock in-memory array database for local simulation
let mockArtworks = [
  {
    id: 1,
    bookId: "1",
    title: "The Lyceum at Midnight",
    artist: "EnchantedPainter",
    image: "/covers/the-secret-history.jpg",
    likes: 42,
    comments: [{ id: 1, user: "AncientReader", text: "The candlelight shadows are flawless." }]
  }
];

export default function handler(req, res) {
  const { method } = req;

  switch (method) {
    case 'GET':
      // Filters art matching a specific query parameter (e.g., /api/fan-art?bookId=1)
      const { bookId } = req.query;
      const filtered = bookId ? mockArtworks.filter(art => art.bookId === bookId) : mockArtworks;
      return res.status(200).json(filtered);

    case 'POST':
      // Handles simulating a new incoming piece of art submitted by the client form
      const { title, artist, bookId: postBookId } = req.body;
      
      if (!title || !artist) {
        return res.status(400).json({ error: 'Missing title or artist signature.' });
      }

      const newArt = {
        id: Date.now(),
        bookId: postBookId || "1",
        title,
        artist,
        image: "/covers/the-secret-history.jpg", // default fallback placeholder image
        likes: 0,
        comments: []
      };

      mockArtworks.push(newArt);
      return res.status(201).json({ message: 'Success', data: newArt });

    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}