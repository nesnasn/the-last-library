import { useState } from "react";

export default function SearchBar({ onSearch, books }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  function handleChange(event) {
    const value = event.target.value;

    setQuery(value);
    onSearch(value);

    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    const matches = books.filter((book) =>
      book.title.toLowerCase().includes(value.toLowerCase())
    );

    setSuggestions(matches.slice(0, 5));
  }

  return (
    <div className="mb-8 relative">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search the library..."
        className="
          w-full
          px-5
          py-3
          rounded-lg
          border
          border-amber-dark
          bg-parchment-light
          text-ink
          font-body
          shadow-page
          focus:outline-none
          focus:ring-2
          focus:ring-amber-dark
        "
      />

      {suggestions.length > 0 && (
        <div
          className="
            absolute
            w-full
            bg-parchment-light
            border
            border-amber-dark
            rounded-lg
            mt-2
            shadow-lg
            z-10
          "
        >
          {suggestions.map((book) => (
            <button
              key={book.id}
              onClick={() => {
                setQuery(book.title);
                onSearch(book.title);
                setSuggestions([]);
              }}
              className="
                w-full
                text-left
                px-4
                py-3
                hover:bg-amber-100
              "
            >
              <p className="font-body text-ink">
                {book.title}
              </p>

              <p className="text-sm text-amber-dark">
                {book.author}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}