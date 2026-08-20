import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function ScrollTop() {
  const [atTop, setAtTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setAtTop(window.scrollY < 300);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scroll = () => {
    if (atTop) {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.button
      type="button"
      onClick={scroll}
      aria-label={atTop ? "Fly to bottom" : "Fly to top"}
      className="
        fixed
        left-6
        bottom-20
        z-[9998]

        w-14
        h-20

        flex
        items-center
        justify-center

        cursor-pointer
        group
      "
      whileHover={{
        scale: 1.08,
      }}
      whileTap={{
        scale: 0.9,
      }}
    >
      <motion.div
        animate={
          atTop
            ? {
                y: [0, 8, 0],
                rotate: 180,
              }
            : {
                y: [0, -7, 0],
                rotate: 0,
              }
        }
        transition={{
          y: {
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotate: {
            duration: 0.5,
            ease: "easeOut",
          },
        }}
        className="
          relative
          w-8
          h-14
        "
      >

        {/* Rocket Body */}
        <div
          className="
            absolute
            top-1
            left-1/2
            -translate-x-1/2

            w-7
            h-11

            rounded-t-[50%]
            rounded-b-[45%]

            bg-gradient-to-b
            from-[#373F51]
            via-[#536174]
            to-[#397F8A]

            dark:from-[#D8DBE2]
            dark:via-[#A9BCD0]
            dark:to-[#58A4B0]

            border
            border-[#58A4B0]/50

            shadow-[0_0_18px_rgba(57,127,138,0.35)]
            dark:shadow-[0_0_18px_rgba(88,164,176,0.45)]
          "
        >

          {/* Window */}
          <div
            className="
              absolute
              top-3
              left-1/2
              -translate-x-1/2

              w-3
              h-3

              rounded-full

              bg-[#D8DBE2]
              dark:bg-[#373F51]

              border
              border-[#58A4B0]
            "
          />

        </div>


        {/* Left Fin */}
        <div
          className="
            absolute
            bottom-2
            left-0

            w-3
            h-5

            bg-[#397F8A]
            dark:bg-[#58A4B0]

            rounded-bl-lg
            rounded-tr-lg

            rotate-[15deg]
          "
        />


        {/* Right Fin */}
        <div
          className="
            absolute
            bottom-2
            right-0

            w-3
            h-5

            bg-[#397F8A]
            dark:bg-[#58A4B0]

            rounded-br-lg
            rounded-tl-lg

            -rotate-[15deg]
          "
        />


        {/* Flame */}
        <motion.div
          animate={{
            height: [8, 15, 9],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 0.45,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            bottom-[-8px]
            left-1/2
            -translate-x-1/2

            w-3

            rounded-b-full
            rounded-t-full

            bg-gradient-to-b
            from-[#397F8A]
            via-[#58A4B0]
            to-transparent

            dark:from-[#D8DBE2]
            dark:via-[#58A4B0]
            dark:to-transparent

            blur-[1px]
          "
        />


        {/* Glow */}
        <motion.div
          animate={{
            scale: [0.8, 1.15, 0.8],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 1.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            inset-[-10px]

            rounded-full

            bg-[#397F8A]/20
            dark:bg-[#58A4B0]/20

            blur-xl

            pointer-events-none
          "
        />

      </motion.div>
    </motion.button>
  );
}

export default ScrollTop;