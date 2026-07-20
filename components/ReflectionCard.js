import { useState } from 'react';
import EmotionTags from './EmotionTags';

const EXPECTATIONS = ['Exceeded', 'Met', 'Fell Short'];

export default function ReflectionForm({ bookId, onSubmit }) {
  const [expectation, setExpectation] = useState('');
  const [emotions, setEmotions] = useState([]);
  const [text, setText] = useState('');

  const toggleEmotion = (emotion) => {
    setEmotions((prev) =>
      prev.includes(emotion)
        ? prev.filter((e) => e !== emotion)
        : [...prev, emotion]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!expectation) return;

    const reflection = {
      id: Date.now(),
      bookId,
      expectation,
      emotions,
      text,
      createdAt: new Date().toISOString(),
    };

    onSubmit(reflection);

    setExpectation('');
    setEmotions([]);
    setText('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#EFE3C8] border border-[#D4AF6A] rounded-lg p-6 space-y-5"
    >
      <div>
        <p className="font-serif text-[#2C2118] mb-2">Did this story meet your expectations?</p>
        <div className="flex gap-3">
          {EXPECTATIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setExpectation(option)}
              className={`px-4 py-2 rounded-full text-sm font-serif border-2 transition-all ${
                expectation === option
                  ? 'bg-[#C98A3B] text-[#2C2118] border-[#C98A3B]'
                  : 'bg-transparent text-[#1F3A2E] border-[#1F3A2E]/40 hover:border-[#C98A3B]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="font-serif text-[#2C2118] mb-2">How did it make you feel?</p>
        <EmotionTags selected={emotions} onToggle={toggleEmotion} />
      </div>

      <div>
        <p className="font-serif text-[#2C2118] mb-2">Written reflection (optional)</p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share your thoughts about this story..."
          rows={4}
          className="w-full p-3 rounded border border-[#1F3A2E]/30 bg-white/50 text-[#2C2118] font-serif focus:outline-none focus:border-[#C98A3B]"
        />
      </div>

      <button
        type="submit"
        disabled={!expectation}
        className="px-6 py-2 bg-[#1F3A2E] text-[#EFE3C8] rounded-full font-serif disabled:opacity-40 hover:bg-[#2C2118] transition-colors"
      >
        Share Reflection
      </button>
    </form>
  );
}