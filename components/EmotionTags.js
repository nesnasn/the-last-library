const EMOTIONS = [
  'Comforting',
  'Heartbreaking',
  'Whimsical',
  'Hopeful',
  'Dark',
  'Thrilling',
  'Funny',
  'Slow Burn',
];

export default function EmotionTags({ selected, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2">
      {EMOTIONS.map((emotion) => {
        const isSelected = selected.includes(emotion);
        return (
          <button
            key={emotion}
            type="button"
            onClick={() => onToggle(emotion)}
            className={`px-4 py-1.5 rounded-full text-sm font-serif border-2 transition-all ${
              isSelected
                ? 'bg-[#1F3A2E] text-[#EFE3C8] border-[#1F3A2E]'
                : 'bg-transparent text-[#1F3A2E] border-[#1F3A2E]/40 hover:border-[#C98A3B]'
            }`}
          >
            {emotion}
          </button>
        );
      })}
    </div>
  );
}