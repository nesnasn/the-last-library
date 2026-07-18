import { useState } from 'react';

// Centralized mock data matching the "UI First" development plan
const initialArtworks = [
  {
    id: 1,
    bookId: "1", // Matches 'The Secret History'
    title: "The Lyceum at Midnight",
    artist: "EnchantedPainter",
    image: "/covers/the-secret-history.jpg", // Reusing local covers as placeholders
    likes: 42,
    hasLiked: false,
    comments: [
      { id: 1, user: "AncientReader", text: "The candlelight shadows are flawless." },
      { id: 2, user: "LibrarianGhost", text: "Magnificent brushwork. This captures the tragedy beautifully." }
    ]
  },
  {
    id: 2,
    bookId: "5", // Matches 'The Night Circus'
    title: "Le Cirque des Rêves Entrance",
    artist: "MidnightSketcher",
    image: "/covers/the-night-circus.jpg",
    likes: 29,
    hasLiked: false,
    comments: []
  }
];

export default function FanArtGallery({ bookId }) {
  const [artworks, setArtworks] = useState(initialArtworks);

  // Filters artwork so it only shows creations for the specific book page opened
  const filteredArt = artworks.filter(art => art.bookId === bookId);

  const handleLike = (id) => {
    setArtworks(artworks.map(art => {
      if (art.id === id) {
        return {
          ...art,
          likes: art.hasLiked ? art.likes - 1 : art.likes + 1,
          hasLiked: !art.hasLiked
        };
      }
      return art;
    }));
  };

  return (
    <div className="mt-12 border-t border-gold/20 pt-10 bg-[#2C2118] text-[#EFE3C8] p-8 rounded-lg shadow-xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="font-display text-3xl italic text-gold">🎨 The Atelier Gallery</h3>
          <p className="font-caption text-sm text-[#EFE3C8]/60 mt-1">Community visions inspired by this grimoire</p>
        </div>
        
        <button className="border border-gold/60 hover:bg-gold/10 text-gold px-4 py-2 rounded font-caption tracking-wider text-sm transition">
          + Contribute Artwork
        </button>
      </div>

      {filteredArt.length === 0 ? (
        <p className="text-center italic my-12 text-[#EFE3C8]/40 font-caption">
          The canvas is empty. Be the first to paint a reflection of this story.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArt.map((art) => (
            <div key={art.id} className="border border-gold/10 bg-black/20 p-4 rounded group hover:border-gold/30 transition">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-[#2C2118] mb-4">
                <img 
                  src={art.image} 
                  alt={art.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-500"
                />
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-display text-xl text-parchment">{art.title}</h4>
                  <p className="font-caption text-xs text-gold/80">by {art.artist}</p>
                </div>
                
                <button 
                  onClick={() => handleLike(art.id)}
                  className={`flex items-center gap-1 font-caption text-sm px-3 py-1 rounded transition ${
                    art.hasLiked ? 'text-amber bg-amber/10' : 'text-[#EFE3C8]/60 hover:text-amber'
                  }`}
                >
                  {art.hasLiked ? '❤️' : '🤍'} {art.likes}
                </button>
              </div>

              {/* Archived thoughts section */}
              <div className="mt-4 pt-4 border-t border-[#EFE3C8]/5 space-y-2">
                <h5 className="font-display text-xs tracking-wider text-gold/60 uppercase">Archived Thoughts</h5>
                {art.comments.length === 0 ? (
                  <p className="text-xs italic text-[#EFE3C8]/30">No reflections left here yet...</p>
                ) : (
                  art.comments.map(c => (
                    <p key={c.id} className="text-xs font-caption leading-relaxed">
                      <span className="text-gold mr-1">{c.user}:</span> {c.text}
                    </p>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}