import { useState } from 'react';

export default function CommentSection({ artworkId, initialComments = [] }) {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !username.trim()) {
      return alert('Please provide both a scribe name and a reflection.');
    }

    // Simulate appending a new comment instantly locally
    const addedComment = {
      id: Date.now(),
      user: username.trim(),
      text: newComment.trim()
    };

    setComments([...comments, addedComment]);
    setNewComment('');
    setUsername('');
  };

  return (
    <div className="mt-6 pt-4 border-t border-gold/10 text-[#EFE3C8]">
      <h5 className="font-display text-sm tracking-wider text-gold/80 mb-4 uppercase">💬 Scholar Reflections</h5>
      
      {/* Existing Comments List */}
      <div className="space-y-3 mb-6 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
        {comments.length === 0 ? (
          <p className="text-xs italic text-[#EFE3C8]/40">No reflections have been archived for this work yet.</p>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="bg-black/15 p-2 rounded border border-gold/5 text-xs font-caption leading-relaxed">
              <span className="text-gold font-medium mr-2">{c.user}:</span>
              <span className="text-parchment/90">{c.text}</span>
            </div>
          ))
        )}
      </div>

      {/* Leave a Comment Form */}
      <form onSubmit={handleSubmit} className="space-y-3 bg-black/10 p-3 rounded border border-gold/10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input 
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Scribe Name..."
            className="sm:col-span-1 bg-black/40 border border-gold/20 rounded p-1.5 font-caption text-xs text-parchment focus:outline-none focus:border-gold/50"
          />
          <input 
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Leave a reflection on this canvas..."
            className="sm:col-span-2 bg-black/40 border border-gold/20 rounded p-1.5 font-caption text-xs text-parchment focus:outline-none focus:border-gold/50"
          />
        </div>
        <div className="flex justify-end">
          <button 
            type="submit"
            className="bg-gold/80 hover:bg-gold text-[#2C2118] font-display text-xs font-medium px-4 py-1.5 rounded transition shadow"
          >
            Ink Reflection
          </button>
        </div>
      </form>
    </div>
  );
}