import { useState } from 'react';

export default function UploadFanArt({ bookId }) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  // Simulates selecting an image file locally
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !artist) return alert('Please provide a title and scribe name.');
    
    // UI-First Placeholder Alert (Database wiring happens in Phase 6)
    alert(`Success! "${title}" has been hung in the library archives (simulation).`);
    
    // Clear the form fields
    setTitle('');
    setArtist('');
    setImagePreview(null);
  };

  return (
    <div className="mt-8 border border-gold/20 bg-[#2C2118] text-[#EFE3C8] p-6 rounded-lg max-w-xl mx-auto shadow-lg">
      <h4 className="font-display text-2xl italic text-gold mb-2">✨ Hang an Illustration</h4>
      <p className="font-caption text-xs text-[#EFE3C8]/60 mb-6">Contribute your vision to the library's magical collection.</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-display text-sm text-gold/80 mb-1">Title of the Work</label>
          <input 
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-black/30 border border-gold/20 rounded p-2 font-caption text-sm text-parchment focus:outline-none focus:border-gold/60"
            placeholder="e.g., Midnight at the Conservatory"
          />
        </div>

        <div>
          <label className="block font-display text-sm text-gold/80 mb-1">Artist Name (Your Pseudonym)</label>
          <input 
            type="text"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            className="w-full bg-black/30 border border-gold/20 rounded p-2 font-caption text-sm text-parchment focus:outline-none focus:border-gold/60"
            placeholder="e.g., The Ink Wizard"
          />
        </div>

        <div>
          <label className="block font-display text-sm text-gold/80 mb-1">Canvas File</label>
          <div className="border border-dashed border-gold/30 hover:border-gold/60 rounded p-4 text-center cursor-pointer transition relative bg-black/10">
            <input 
              type="file" 
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
            />
            {imagePreview ? (
              <div className="space-y-2">
                <img src={imagePreview} alt="Preview" className="max-h-40 mx-auto rounded border border-gold/20 shadow" />
                <p className="font-caption text-xs text-gold">Click or drag to swap canvas</p>
              </div>
            ) : (
              <div className="py-4">
                <p className="font-caption text-sm text-[#EFE3C8]/70">Drop an image here or click to browse</p>
                <p className="font-caption text-[10px] text-[#EFE3C8]/40 mt-1">PNG, JPG up to 5MB</p>
              </div>
            )}
          </div>
        </div>

        <button 
          type="submit"
          className="w-full mt-4 bg-gold hover:bg-gold/90 text-[#2C2118] font-display font-medium py-2 rounded transition shadow-md tracking-wide"
        >
          📜 Archive Artwork
        </button>
      </form>
    </div>
  );
}