import Link from "next/link";

export default function BookCard({ book }) {
  return (
    <Link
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


        <div className="p-6">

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


          <div className="mt-5 flex gap-2 flex-wrap">
            {book.genre?.map((genre) => (
              <span
                key={genre}
                className="
                  border
                  border-forest
                  px-3
                  py-1
                  rounded
                  text-sm
                "
              >
                {genre}
              </span>
            ))}
          </div>

        </div>

      </div>
    </Link>
  );
}