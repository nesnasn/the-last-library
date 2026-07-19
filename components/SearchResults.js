import BookCard from "./BookCard";

export default function SearchResults({ results }) {
  if (results.length === 0) {
    return (
      <p className="text-ink-light font-body text-xl">
        No books found in the library.
      </p>
    );
  }

  return (
    <div
      className="
        columns-1
        md:columns-2
        lg:columns-3
        gap-8
      "
    >
      {results.map((book) => (
        <BookCard
          key={book.id}
          book={book}
        />
      ))}
    </div>
  );
}