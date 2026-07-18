import { useRouter } from "next/router";
import Link from "next/link";
import { books } from "../../lib/books";

export default function BookPage() {

  const router = useRouter();
  const { id } = router.query;


  if (!id) {
    return <p>Loading...</p>;
  }


  const book = books.find((b) => b.id === Number(id));


  if (!book) {
    return <h1>Book not found.</h1>;
  }


  return (

    <div className="min-h-screen bg-parchment">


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



    </div>

  );

}