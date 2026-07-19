import Link from "next/link";
import { useEffect, useState } from "react";
import { books } from "../lib/books";
import SearchBar from "../components/SearchBar";
import SearchResults from "../components/SearchResults";

export default function Shelf() {
  const [profile, setProfile] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [apiResults, setApiResults] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortOption, setSortOption] = useState("default");
  const [recentSearches, setRecentSearches] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("llProfile");
    const savedSearches = localStorage.getItem("recentSearches");

    if (saved) {
      setProfile(JSON.parse(saved));
    }

    if (savedSearches) {
      setRecentSearches(JSON.parse(savedSearches));
    }
  }, []);

  // 🔍 SEARCH FUNCTION (FIXED)
 const handleSearch = async (query) => {
  setSearchQuery(query);

  if (query.trim() === "") {
    setApiResults([]);
    return;
  }

  setLoading(true); // ✅ START loading

  const updatedSearches = [
    query,
    ...recentSearches.filter((item) => item !== query),
  ].slice(0, 5);

  setRecentSearches(updatedSearches);

  localStorage.setItem(
    "recentSearches",
    JSON.stringify(updatedSearches)
  );

  try {
    const response = await fetch(
      `/api/books/search?query=${encodeURIComponent(query)}`
    );

    const data = await response.json();

    setApiResults(Array.isArray(data) ? data : []);
  } catch (error) {
    console.log("Search failed", error);
  }

  setLoading(false); // ✅ STOP loading
};
  // 📚 FILTER LOCAL BOOKS
  const filteredBooks = books.filter((book) => {
    const query = searchQuery.toLowerCase();

    const matchesSearch =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.genre.some((genre) =>
        genre.toLowerCase().includes(query)
      );

    const matchesGenre =
      selectedGenre === "All" ||
      book.genre.includes(selectedGenre);

    return matchesSearch && matchesGenre;
  });

  // 🎭 GENRES
  const genres = [
    "All",
    ...new Set(books.flatMap((book) => book.genre)),
  ];

  // 🔽 SORTING
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortOption) {
      case "title":
        return a.title.localeCompare(b.title);

      case "newest":
        return b.published - a.published;

      case "oldest":
        return a.published - b.published;

      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-parchment px-8 py-12">
      <div className="max-w-7xl mx-auto">

        <h1 className="font-display text-6xl text-forest mb-4">
          Your Shelf
        </h1>

        <p className="font-body text-xl text-ink-light mb-12">
          {profile
            ? `A collection chosen for a reader who loves ${
                profile.mood || "stories"
              }.`
            : "The librarian is preparing your collection."}
        </p>

        {/* 🔍 SEARCH */}
        <SearchBar onSearch={handleSearch} books={books} />

        {/* 🕓 RECENT SEARCHES */}
        {recentSearches.length > 0 && (
          <div className="my-6">
            <h3 className="font-display text-2xl text-forest mb-3">
              Recent Searches
            </h3>

            <div className="flex flex-wrap gap-3">
              {recentSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => handleSearch(search)}
                  className="border border-forest px-4 py-2 rounded-full text-forest hover:bg-forest hover:text-parchment transition"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 🎭 GENRE FILTER */}
        <div className="flex flex-wrap gap-3 my-6">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-full border transition ${
                selectedGenre === genre
                  ? "bg-forest text-parchment border-forest"
                  : "border-forest text-forest hover:bg-forest hover:text-parchment"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* 🔽 SORT */}
        <div className="my-6">
          <label className="mr-3 font-body text-forest">
            Sort by:
          </label>

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="border border-forest rounded px-3 py-2 bg-parchment"
          >
            <option value="default">Default</option>
            <option value="title">Title (A–Z)</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* 📚 RESULTS */}
        {loading ? (
 <p className="text-center text-forest text-xl mt-10 animate-pulse">
  📖 The librarian is searching for your book...
</p>
) : (
  <SearchResults
    results={searchQuery ? apiResults : sortedBooks}
  />
)}
        

      </div>
    </div>
  );
}