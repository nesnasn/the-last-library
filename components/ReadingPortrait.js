import { useState } from "react";
import { useRouter } from "next/router";

export default function ReadingPortrait() {
  const router = useRouter();

  const [step, setStep] = useState(0);

  const [shelves, setShelves] = useState([]);
  const [mood, setMood] = useState("");
  const [pace, setPace] = useState("");

  const genres = [
    "Fantasy",
    "Mystery",
    "Romance",
    "Science Fiction",
    "Literary",
    "Horror",
    "History",
    "Nonfiction",
  ];

  const moods = [
    "Escape",
    "Feel",
    "Learn",
    "Challenge",
  ];

  const paces = [
    "Fast page-turner",
    "Slow atmospheric",
  ];


  function finish() {
    const profile = {
      shelves,
      mood,
      pace,
    };

    localStorage.setItem(
      "llProfile",
      JSON.stringify(profile)
    );

    router.push("/shelf");
  }


  return (
    <div
      className="
        min-h-screen
        bg-parchment
        flex
        items-center
        justify-center
        p-8
      "
    >

      <div
        className="
          max-w-2xl
          w-full
          bg-parchment-light
          rounded-lg
          shadow-page
          p-10
          text-center
        "
      >

        <h1
          className="
            font-display
            text-5xl
            text-forest
            mb-8
          "
        >
          Reading Portrait
        </h1>


        {/* STEP 1: SHELVES */}

        {step === 0 && (

          <>
            <p
              className="
                font-body
                text-xl
                mb-8
              "
            >
              Welcome, wanderer.
              Which shelves call to you?
            </p>


            <div
              className="
                grid
                grid-cols-2
                gap-4
              "
            >

              {genres.map((g) => (

                <button
                  key={g}

                  onClick={() => {

                    setShelves(
                      shelves.includes(g)
                        ?
                        shelves.filter(
                          (x) => x !== g
                        )
                        :
                        [...shelves, g]
                    );

                  }}

                  className={`
                    p-3
                    border
                    rounded
                    transition
                    ${
                      shelves.includes(g)
                        ?
                        "bg-forest text-parchment"
                        :
                        "bg-white/40"
                    }
                  `}
                >

                  {g}

                </button>

              ))}

            </div>


            <button
              onClick={() => setStep(1)}

              className="
                mt-8
                bg-amber
                text-white
                px-8
                py-3
                rounded
              "
            >
              Continue
            </button>

          </>

        )}



        {/* STEP 2: MOOD */}

        {step === 1 && (

          <>

            <p
              className="
                text-xl
                mb-6
              "
            >
              What kind of journey do you seek?
            </p>


            <div
              className="
                grid
                gap-4
              "
            >

              {moods.map((m) => (

                <button

                  key={m}

                  onClick={() => setMood(m)}

                  className={`
                    border
                    p-3
                    rounded
                    transition
                    ${
                      mood === m
                        ?
                        "bg-forest text-parchment"
                        :
                        "bg-white/40"
                    }
                  `}
                >

                  {m}

                </button>

              ))}

            </div>


            <button

              onClick={() => setStep(2)}

              className="
                mt-8
                bg-amber
                text-white
                px-8
                py-3
                rounded
              "
            >

              Continue

            </button>


          </>

        )}




        {/* STEP 3: PACE */}

        {step === 2 && (

          <>

            <p
              className="
                text-xl
                mb-6
              "
            >
              How do you travel through stories?
            </p>


            <div
              className="
                grid
                gap-4
              "
            >

              {paces.map((p) => (

                <button

                  key={p}

                  onClick={() => setPace(p)}

                  className={`
                    border
                    p-3
                    rounded
                    transition
                    ${
                      pace === p
                        ?
                        "bg-forest text-parchment"
                        :
                        "bg-white/40"
                    }
                  `}
                >

                  {p}

                </button>

              ))}

            </div>


            <button

              onClick={finish}

              className="
                mt-8
                bg-forest
                text-parchment
                px-8
                py-3
                rounded
              "
            >

              Enter My Library

            </button>


          </>

        )}

      </div>

    </div>
  );
}