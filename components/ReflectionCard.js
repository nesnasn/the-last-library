export default function ReflectionCard({ reflection }) {
  const timeAgo = new Date(reflection.createdAt).toLocaleDateString();

  const expectationColor = {
    Exceeded: 'text-[#1F3A2E]',
    Met: 'text-[#C98A3B]',
    'Fell Short': 'text-[#8B4A4A]',
  };

  return (
    <div className="bg-white/40 border border-[#D4AF6A]/50 rounded-lg p-4">
      <div className="flex justify-between items-center mb-2">
        <span className={`font-serif font-bold text-sm ${expectationColor[reflection.expectation]}`}>
          {reflection.expectation} Expectations
        </span>
        <span className="text-xs text-[#1F3A2E]/60">{timeAgo}</span>
      </div>

      {reflection.emotions?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {reflection.emotions.map((emotion) => (
            <span
              key={emotion}
              className="px-2 py-0.5 bg-[#1F3A2E]/10 text-[#1F3A2E] rounded-full text-xs font-serif"
            >
              {emotion}
            </span>
          ))}
        </div>
      )}

      {reflection.text && (
        <p className="text-[#2C2118] font-serif italic text-sm leading-relaxed">
          "{reflection.text}"
        </p>
      )}
    </div>
  );
}