import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  BookOpen,
  Rocket,
  Trophy,
} from "lucide-react";

import ImageSlider from "./ImageSlider";

function Journey() {
  const journey = [
    {
      year: "2023",
      icon: <Code2 size={18} />,
      title: "Started Learning with FreeCodeCamp",
      text:
        "Started my web development journey with FreeCodeCamp, learning HTML, CSS, JavaScript and programming fundamentals.",
      images: [
        "/f1.PNG",
        "/f2.PNG",
      ],
    },

    {
      year: "2024",
      icon: <BookOpen size={18} />,
      title: "Building Web Foundations",
      text:
        "Expanded my frontend knowledge with W3Schools while building many practice projects.",
      images: [
        "/w1.PNG",
        "/w2.PNG",
        "/w3.PNG",
      ],
    },

    {
      year: "2025",
      icon: <Rocket size={18} />,
      title: "Self Learning",
      text:
        "Learned React, APIs, WordPress, GitHub, Tailwind CSS, AI tools and built many personal projects from YouTube and online courses.",
      images: [
        "/y.jfif",
        "/c.jfif",
        "/w.jfif",
        "/p.jfif",
      ],
    },

    {
      year: "2026",
      icon: <Trophy size={18} />,
      title: "CodeWeekend Bootcamp",
      text:
        "Completed an intensive Web & AI Bootcamp where I built real-world AI powered applications.",
      images: [
        "/cw.PNG",
      ],
    },
  ];

  const [active, setActive] = useState(0);

  return (
    <section
      id="journey"
      className="bg-[#1B1B1E] pt-12 pb-20 px-5"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p
            className="
              uppercase
              tracking-[0.25em]
              text-[#58A4B0]
              text-xs
              font-semibold
            "
          >
            MY JOURNEY
          </p>

          <h2
            className="
              text-3xl
              md:text-4xl
              font-bold
              mt-2
              text-[#D8DBE2]
            "
          >
            From Learning To Building
          </h2>
        </motion.div>

        {/* Timeline */}
        <div
          className="
            relative
            flex
            justify-between
            items-center
            mb-10
          "
        >
          <div
            className="
              absolute
              h-[2px]
              bg-[#373F51]
              left-0
              right-0
              top-1/2
              -translate-y-1/2
            "
          />

          {journey.map((item, index) => (
            <button
              key={item.year}
              onClick={() => setActive(index)}
              className="
                relative
                z-10
                flex
                flex-col
                items-center
              "
            >
              <motion.div
                whileHover={{ scale: 1.08 }}
                animate={{
                  backgroundColor:
                    active === index
                      ? "#58A4B0"
                      : "#373F51",
                }}
                className="
                  w-11
                  h-11
                  rounded-full
                  flex
                  items-center
                  justify-center
                  text-white
                  transition
                "
              >
                {item.icon}
              </motion.div>

              <span
                className="
                  mt-2
                  text-[#D8DBE2]
                  text-sm
                  font-semibold
                "
              >
                {item.year}
              </span>
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -25,
            }}
            transition={{
              duration: 0.4,
            }}
            className="
              bg-white/[0.05]
              border
              border-white/10
              rounded-[26px]
              p-6
              md:p-7
              backdrop-blur-xl
              grid
              lg:grid-cols-2
              gap-8
              items-center
            "
          >
            <div>
              <span
                className="
                  inline-flex
                  items-center
                  gap-2
                  bg-[#58A4B0]/15
                  text-[#58A4B0]
                  px-3
                  py-1.5
                  rounded-full
                  text-sm
                  font-semibold
                "
              >
                {journey[active].icon}
                {journey[active].year}
              </span>

              <h3
                className="
                  text-2xl
                  md:text-3xl
                  font-bold
                  text-[#D8DBE2]
                  mt-5
                "
              >
                {journey[active].title}
              </h3>

              <p
                className="
                  mt-4
                  text-[#A9BCD0]
                  leading-7
                  text-base
                "
              >
                {journey[active].text}
              </p>
            </div>

            <ImageSlider
              images={journey[active].images}
              title={journey[active].title}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Journey;