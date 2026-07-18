import { useState } from "react";
import { useRouter } from "next/router";


export default function Door() {

  const router = useRouter();

  const [opening, setOpening] = useState(false);


  function openDoor(){

    setOpening(true);

    setTimeout(() => {

      const profile =
        localStorage.getItem("llProfileId");


      if(profile){
        router.push("/shelf");
      }

      else {
        router.push("/onboarding");
      }

    },900);

  }


  return (

    <div
      className="
      relative
      h-screen
      w-full
      overflow-hidden
      flex
      items-center
      justify-center
      bg-ink
      "
    >


      {/* candle glow */}

      <div
        className="
        absolute
        h-[500px]
        w-[500px]
        rounded-full
        bg-amber/30
        blur-3xl
        animate-pulse
        "
      />



      <button
        onClick={openDoor}
        className="relative"
      >


        {/* doorway light */}

        <div
          className={`
          absolute
          inset-0
          bg-amber-light
          blur-3xl
          transition-opacity
          duration-700
          ${
            opening
            ? "opacity-100"
            :"opacity-0"
          }
          `}
        />



        {/* wooden door */}


        <div
          className="
          h-[360px]
          w-[230px]
          bg-gradient-to-b
          from-[#81542f]
          via-[#5c3d24]
          to-[#3b2515]
          border-4
          border-[#2c1c10]
          rounded
          shadow-page
          transition-transform
          duration-1000
          origin-left
          "
          style={{
            transform:
            opening
            ?
            "perspective(1200px) rotateY(-75deg)"
            :
            "perspective(1200px) rotateY(0deg)"
          }}
        >


          {/* door panels */}

          <div className="
          absolute
          inset-5
          border
          border-gold/40
          " />


          {/* handle */}

          <div
          className="
          absolute
          right-5
          top-1/2
          h-4
          w-4
          rounded-full
          bg-gold
          "
          />

        </div>


      </button>



      <div
      className="
      absolute
      bottom-20
      text-center
      "
      >

        <h1
        className="
        font-display
        text-5xl
        italic
        text-parchment
        "
        >

        The Last Library

        </h1>


        <p
        className="
        mt-4
        font-caption
        text-parchment/60
        "
        >

        Every shelf remembers a reader.

        </p>

      </div>


    </div>

  );
}