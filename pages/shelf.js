import Link from "next/link";
import { useEffect, useState } from "react";
import { books } from "../lib/books";

export default function Shelf() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("llProfile");

    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  return (
    <div
      className="
        min-h-screen
        bg-parchment
        px-8
        py-12
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
        "
      >
        <h1
          className="
            font-display
            text-6xl
            text-forest
            mb-4
          "
        >
          Your Shelf
        </h1>

        <p
          className="
            font-body
            text-xl
            text-ink-light
            mb-12
          "
        >
          {profile
            ? `A collection chosen for a reader who loves ${
                profile.mood || "stories"
              }.`
            : "The librarian is preparing your collection."}
        </p>

        <div
          className="
            columns-1
            md:columns-2
            lg:columns-3
            gap-8
          "
        >
          {books.map((book) => (
            <Link
              key={book.id}
              href={`/book/${book.id}`}
              className="block"
            >
              <div
                className="
                  mb-8
                  break-inside-avoid
                  bg-parchment-light
                  rounded-lg
                  shadow-page
                  overflow-hidden
                  transition-all
                  duration-300
                  hover:shadow-2xl
                  hover:-translate-y-1
                "
              >
                <div className="flex justify-center pt-6">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="
                      h-[340px]
                      w-auto
                      rounded-md
                      shadow-lg
                      transition-transform
                      duration-300
                      hover:scale-105
                    "
                  />
                </div>

                <div
                  className="
                    p-6
                  "
                >
                  <h2
                    className="
                      font-display
                      text-3xl
                      text-forest
                    "
                  >
                    {book.title}
                  </h2>

                  <p
                    className="
                      font-caption
                      text-amber-dark
                      mb-4
                    "
                  >
                    {book.author}
                  </p>

                  <p
                    className="
                      text-ink-light
                      leading-relaxed
                    "
                  >
                    {book.reason}
                  </p>

                  <div
                    className="
                      mt-5
                      flex
                      gap-2
                      flex-wrap
                    "
                  >
                    <button
                      className="
                        border
                        border-forest
                        px-3
                        py-1
                        rounded
                        text-sm
                        hover:bg-forest
                        hover:text-parchment
                      "
                    >
                      Currently Reading
                    </button>

                    <button
                      className="
                        border
                        border-amber-dark
                        px-3
                        py-1
                        rounded
                        text-sm
                      "
                    >
                      Want to Read
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}