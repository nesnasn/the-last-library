import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { books } from "../../lib/books";
import FanArtGallery from "../../components/FanArtGallery";
import UploadFanArt from "../../components/UploadFanArt";
import ReflectionForm from '../../components/ReflectionForm';
import ReflectionCard from '../../components/ReflectionCard';
import ThemeBackground from '../../components/ThemeBackground';
import { getThemeForBook } from '../../lib/themes';

export default function BookPage() {

  const router = useRouter();
  const { id } = router.query;

  const [status, setStatus] = useState("");

  // Find the book (will be undefined until id exists)
  const book = books.find((b) => b.id === Number(id));
  const theme = getThemeForBook(book);

const [reflections, setReflections] = useState([]);

useEffect(() => {
  if (!book) return;
  fetch(`/api/reflections?bookId=${book.id}`)
    .then((res) => res.json())
    .then(setReflections);
}, [book]);

const handleNewReflection = async (reflection) => {
  const res = await fetch('/api/reflections', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reflection),
  });
  const saved = await res.json();
  setReflections((prev) => [saved, ...prev]);
};

useEffect(() => {
  if (!id) return;

  const saved =
    JSON.parse(localStorage.getItem("readingStatus")) || {};

  setStatus(saved[id] || "");
}, [id]);

function updateStatus(newStatus) {
  if (!id) return;

  const saved =
    JSON.parse(localStorage.getItem("readingStatus")) || {};

  saved[id] = newStatus;

  localStorage.setItem(
    "readingStatus",
    JSON.stringify(saved)
  );

  setStatus(newStatus);
}

if (!id) {
  return <p>Loading...</p>;
}

if (!book) {
  return <h1>Book not found.</h1>;
}

const relatedBooks = books
  .filter(
    (b) =>
      b.id !== book.id &&
      b.genre &&
      book.genre &&
      b.genre.some((g) => book.genre.includes(g))
  )
  .slice(0, 3);

  return (

    <div className="min-h-screen">
      <ThemeBackground theme={theme} />


      {/* Back Button */}

      <div className="max-w-6xl mx-auto pt-10 px-8">

        <Link
          href="/shelf"
          className="
            text-forest
            hover:text-amber
            transition
            font-body
          "
        >
          ← Return to Shelf
        </Link>

      </div>



      {/* Hero Section */}

      <section
        className="
          max-w-6xl
          mx-auto
          px-8
          py-12
          grid
          lg:grid-cols-2
          gap-16
          items-center
        "
      >


        {/* Cover */}

        <div className="flex justify-center">

          <img
            src={book.cover}
            alt={book.title}
            className="
              h-[560px]
              rounded-xl
              shadow-2xl
            "
          />

        </div>



        {/* Book Information */}

        <div>


          <p
            className="
              uppercase
              tracking-[0.3em]
              text-amber-dark
              text-sm
              mb-3
            "
          >
            The Last Library Collection
          </p>



          <h1
            className="
              font-display
              text-6xl
              text-forest
              mb-4
            "
          >
            {book.title}
          </h1>



          <h2
            className="
              text-2xl
              text-amber-dark
              mb-8
            "
          >
            {book.author}
          </h2>



          {/* Genres */}

          <div
            className="
              flex
              flex-wrap
              gap-3
              mb-8
            "
          >

            {book.genre?.map((g) => (

              <span
                key={g}
                className="
                  px-4
                  py-2
                  rounded-full
                  border
                  border-amber-dark
                  text-forest
                  bg-parchment-light
                "
              >
                {g}
              </span>

            ))}

          </div>




          {/* Metadata */}

          <div
            className="
              flex
              gap-10
              text-lg
              text-ink-light
              mb-10
            "
          >

            <p>

              <strong>Published</strong>

              <br />

              {book.published}

            </p>



            <p>

              <strong>Pages</strong>

              <br />

              {book.pages}

            </p>


          </div>
       <div
  className="
    flex
    gap-4
    mt-8
    flex-wrap
  "
>

  <button
    onClick={() => updateStatus("Currently Reading")}
    className={`
      px-5
      py-3
      rounded-lg
      transition
      ${
        status === "Currently Reading"
          ? "bg-forest text-parchment"
          : "border border-forest text-forest hover:bg-forest hover:text-parchment"
      }
    `}
  >
    📖 Currently Reading
  </button>

  <button
    onClick={() => updateStatus("Want To Read")}
    className={`
      px-5
      py-3
      rounded-lg
      transition
      ${
        status === "Want To Read"
          ? "bg-amber-dark text-parchment"
          : "border border-amber-dark text-amber-dark hover:bg-amber-dark hover:text-parchment"
      }
    `}
  >
    📚 Want To Read
  </button>

</div>

{status && (
  <p
    className="
      mt-5
      italic
      text-forest
    "
  >
    Your reading status: <strong>{status}</strong>
  </p>
)}

        </div>


      </section>





      {/* Description */}

      <section
        className="
          max-w-4xl
          mx-auto
          px-8
          pb-12
        "
      >

        <h2
          className="
            font-display
            text-4xl
            text-forest
            mb-5
          "
        >
          From the Stacks
        </h2>



        <p
          className="
            text-lg
            leading-relaxed
            text-ink-light
          "
        >
          {book.description}
        </p>


      </section>





      {/* Librarian Note */}

      <section
        className="
          max-w-4xl
          mx-auto
          px-8
          pb-12
        "
      >

        <div
          className="
            bg-parchment-light
            border
            border-amber-dark
            rounded-xl
            p-8
            shadow-page
          "
        >

          <h2
            className="
              font-display
              text-4xl
              text-forest
              mb-5
            "
          >
            The Librarian's Note
          </h2>



          <p
            className="
              italic
              text-lg
              leading-relaxed
              text-ink-light
            "
          >
            "{book.librarianNote}"
          </p>


        </div>


      </section>





      {/* Reader Atmosphere */}

      <section
        className="
          max-w-4xl
          mx-auto
          px-8
          pb-16
        "
      >

        <h2
          className="
            font-display
            text-4xl
            text-forest
            mb-5
          "
        >
          Reader Atmosphere
        </h2>



        <div
          className="
            flex
            flex-wrap
            gap-3
          "
        >

          {book.mood?.map((m) => (

            <span
              key={m}
              className="
                px-4
                py-2
                rounded-full
                bg-forest
                text-parchment
              "
            >
              {m}
            </span>

          ))}


        </div>


      </section>

{/* Related Books */}

<section
  className="
    max-w-6xl
    mx-auto
    px-8
    pb-20
  "
>

  <h2
    className="
      font-display
      text-4xl
      text-forest
      mb-8
    "
  >
    You May Also Enjoy
  </h2>

  <div
    className="
      grid
      md:grid-cols-3
      gap-8
    "
  >

    {relatedBooks.map((related) => (

      <Link
        key={related.id}
        href={`/book/${related.id}`}
        className="
          bg-parchment-light
          rounded-xl
          shadow-page
          overflow-hidden
          transition
          hover:-translate-y-1
          hover:shadow-2xl
        "
      >

        <img
          src={related.cover}
          alt={related.title}
          className="
            h-72
            w-full
            object-cover
          "
        />

        <div className="p-5">

          <h3
            className="
              font-display
              text-2xl
              text-forest
            "
          >
            {related.title}
          </h3>

          <p
            className="
              text-amber-dark
              mb-3
            "
          >
            {related.author}
          </p>

          <p
            className="
              text-sm
              text-ink-light
            "
          >
            {related.reason}
          </p>

        </div>

      </Link>

    ))}

  </div>

</section>
{/* Reader Reflections */}

<section
  className="
    max-w-4xl
    mx-auto
    px-8
    pb-20
  "
>

  <h2
    className="
      font-display
      text-4xl
      text-forest
      mb-6
    "
  >
    Reader Reflections
  </h2>

  <ReflectionForm
    bookId={book.id}
    onSubmit={handleNewReflection}
  />

  <div className="mt-8 space-y-4">

    {reflections.length === 0 ? (

      <p className="italic text-ink-light">
        No reflections yet. Be the first to share.
      </p>

    ) : (

      reflections.map((reflection) => (

        <ReflectionCard
          key={reflection.id}
          reflection={reflection}
        />

      ))

    )}

  </div>

</section>

{/* Fan Art */}

<section
  className="
    max-w-6xl
    mx-auto
    px-8
    pb-20
  "
>

  <UploadFanArt bookId={String(book.id)} />

  <FanArtGallery bookId={String(book.id)} />

</section>

    </div>

  );

}