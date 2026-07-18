import { useEffect, useState } from "react";


const books = [
  {
    title: "The Secret History",
    author: "Donna Tartt",
    cover:
      "https://covers.openlibrary.org/b/isbn/9781408802922-L.jpg",
    reason:
      "Because you enjoy hidden worlds, complicated characters, and stories that feel like forbidden manuscripts.",
  },

  {
    title: "Fourth Wing",
    author: "Rebecca Yarros",
    cover:
      "https://covers.openlibrary.org/b/isbn/9781649374042-L.jpg",
    reason:
      "Because you are drawn to dangerous worlds, impossible challenges, and unforgettable adventures.",
  },

  {
    title: "Atomic Habits",
    author: "James Clear",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    reason:
      "Because every reader builds a life through small rituals, one page at a time.",
  },

  {
    title: "And Then There Were None",
    author: "Agatha Christie",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780062073488-L.jpg",
    reason:
      "Because you appreciate mysteries where every clue matters and every shadow hides a secret.",
  },

  {
    title: "The Night Circus",
    author: "Erin Morgenstern",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780307744432-L.jpg",
    reason:
      "Because your imagination belongs somewhere between candlelight, magic, and impossible wonders.",
  },
];


export default function Shelf() {

  const [profile, setProfile] = useState(null);


  useEffect(() => {

    const saved =
      localStorage.getItem("llProfile");

    if(saved){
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


      <div className="
        max-w-7xl
        mx-auto
      ">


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
            ?
            `A collection chosen for a reader who loves ${
              profile.mood || "stories"
            }.`
            :
            "The librarian is preparing your collection."
          }

        </p>



        <div
          className="
            columns-1
            md:columns-2
            lg:columns-3
            gap-8
          "
        >


          {books.map((book)=>(

            <div
              key={book.title}
              className="
                mb-8
                break-inside-avoid
                bg-parchment-light
                rounded-lg
                shadow-page
                overflow-hidden
              "
            >
        <img
  src={book.cover}
  alt={book.title}
  className="
    w-full
    h-[430px]
    object-cover
  "
/>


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


          ))}


        </div>


      </div>


    </div>

  );

}