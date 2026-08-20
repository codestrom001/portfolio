import { motion } from "framer-motion";
import {
  Award,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

function Certificates() {
  return (
    <section
      id="certificates"
      className="
        px-6
        py-20
        bg-[#f5f7fa]
        dark:bg-[#1B1B1E]
        transition-colors
        duration-500
        overflow-hidden
      "
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p
            className="
              text-[#397F8A]
              dark:text-[#58A4B0]
              uppercase
              tracking-[0.25em]
              text-xs
              font-semibold
            "
          >
            Achievements
          </p>

          <h2
            className="
              mt-3
              text-4xl
              md:text-5xl
              font-bold
              text-[#1B1B1E]
              dark:text-[#D8DBE2]
            "
          >
            Certificates
          </h2>

          <p
            className="
              mt-3
              text-sm
              text-[#536174]
              dark:text-[#A9BCD0]
            "
          >
            Milestones from my learning and development journey.
          </p>
        </motion.div>


        {/* MAIN CARD */}
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="
            group
            relative
            overflow-hidden
            rounded-[2rem]
            border
            border-[#A9BCD0]/30
            dark:border-white/10
            bg-white
            dark:bg-white/[0.035]
            shadow-[0_15px_50px_rgba(27,27,30,0.08)]
            dark:shadow-[0_15px_50px_rgba(0,0,0,0.25)]
            p-7
            md:p-10
            transition-all
            duration-500
            hover:border-[#58A4B0]/50
            hover:shadow-[0_25px_70px_rgba(88,164,176,0.12)]
          "
        >

          {/* BACKGROUND GLOW */}
          <div
            className="
              pointer-events-none
              absolute
              -top-32
              -right-32
              w-80
              h-80
              rounded-full
              bg-[#58A4B0]/10
              blur-[90px]
              transition-all
              duration-700
              group-hover:bg-[#58A4B0]/15
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -bottom-32
              -left-32
              w-72
              h-72
              rounded-full
              bg-[#A9BCD0]/10
              blur-[90px]
            "
          />


          <div
            className="
              relative
              grid
              md:grid-cols-[0.8fr_1.2fr]
              gap-10
              items-center
            "
          >

            {/* =========================================
                CERTIFICATE VISUAL
            ========================================= */}
            <div className="flex justify-center">

              <motion.div
                animate={{
                  y: [0, -7, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  relative
                  w-[210px]
                  h-[170px]
                  sm:w-[230px]
                  sm:h-[185px]
                "
              >

                {/* Outer frame */}
                <div
                  className="
                    absolute
                    inset-0
                    rounded-2xl
                    border
                    border-[#58A4B0]/30
                    rotate-3
                    bg-[#58A4B0]/5
                  "
                />

                {/* Certificate */}
                <div
                  className="
                    absolute
                    inset-3
                    rounded-xl
                    bg-white
                    dark:bg-[#373F51]
                    border
                    border-[#A9BCD0]/40
                    dark:border-white/10
                    shadow-xl
                    overflow-hidden
                  "
                >

                  {/* Top accent */}
                  <div
                    className="
                      h-2
                      bg-[#58A4B0]
                    "
                  />

                  <div className="p-5">

                    {/* Certificate icon */}
                    <div className="flex justify-center">
                      <div
                        className="
                          w-12
                          h-12
                          rounded-full
                          bg-[#58A4B0]/10
                          border
                          border-[#58A4B0]/25
                          flex
                          items-center
                          justify-center
                        "
                      >
                        <Award
                          size={25}
                          className="text-[#58A4B0]"
                        />
                      </div>
                    </div>

                    {/* Fake certificate lines */}
                    <div className="mt-4 space-y-2">

                      <div
                        className="
                          mx-auto
                          h-2
                          w-24
                          rounded-full
                          bg-[#373F51]/20
                          dark:bg-[#D8DBE2]/20
                        "
                      />

                      <div
                        className="
                          mx-auto
                          h-1.5
                          w-32
                          rounded-full
                          bg-[#A9BCD0]/30
                        "
                      />

                      <div
                        className="
                          mx-auto
                          h-1.5
                          w-20
                          rounded-full
                          bg-[#A9BCD0]/20
                        "
                      />

                    </div>

                    {/* Seal */}
                    <div
                      className="
                        absolute
                        bottom-3
                        right-4
                        w-8
                        h-8
                        rounded-full
                        border
                        border-[#58A4B0]/50
                        flex
                        items-center
                        justify-center
                        bg-[#58A4B0]/10
                      "
                    >
                      <ShieldCheck
                        size={16}
                        className="text-[#58A4B0]"
                      />
                    </div>

                  </div>

                </div>


                {/* Floating sparkle */}
                <motion.div
                  animate={{
                    rotate: [0, 12, -12, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                  }}
                  className="
                    absolute
                    -top-5
                    -right-4
                    text-[#58A4B0]
                  "
                >
                  <Sparkles size={25} />
                </motion.div>


                {/* Floating badge */}
                <motion.div
                  animate={{
                    y: [0, 4, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="
                    absolute
                    -bottom-4
                    -left-5
                    px-3
                    py-2
                    rounded-xl
                    bg-white
                    dark:bg-[#373F51]
                    border
                    border-[#A9BCD0]/30
                    dark:border-white/10
                    shadow-lg
                    text-xs
                    font-semibold
                    text-[#397F8A]
                    dark:text-[#58A4B0]
                  "
                >
                  75% Complete
                </motion.div>

              </motion.div>

            </div>


            {/* =========================================
                CONTENT
            ========================================= */}
            <div className="text-center md:text-left">

              {/* Status */}
              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-3
                  py-1.5
                  rounded-full
                  bg-[#58A4B0]/10
                  border
                  border-[#58A4B0]/20
                  text-[#397F8A]
                  dark:text-[#58A4B0]
                  text-xs
                  font-semibold
                "
              >
                <span
                  className="
                    w-1.5
                    h-1.5
                    rounded-full
                    bg-[#58A4B0]
                    shadow-[0_0_8px_#58A4B0]
                    animate-pulse
                  "
                />

                COLLECTION IN PROGRESS
              </div>


              <h3
                className="
                  mt-5
                  text-3xl
                  md:text-4xl
                  font-bold
                  leading-tight
                  text-[#1B1B1E]
                  dark:text-[#D8DBE2]
                "
              >
                Building the next
                <span className="text-[#58A4B0]">
                  {" "}milestone.
                </span>
              </h3>


              <p
                className="
                  mt-4
                  max-w-xl
                  text-sm
                  md:text-base
                  leading-7
                  text-[#536174]
                  dark:text-[#A9BCD0]
                "
              >
                My certificate collection is growing alongside my skills.
                More achievements from my coding and AI journey will be
                showcased here soon.
              </p>


              {/* PROGRESS */}
              <div className="mt-7 max-w-lg">

                <div
                  className="
                    flex
                    items-center
                    justify-between
                    mb-2
                    text-xs
                  "
                >
                  <span
                    className="
                      text-[#536174]
                      dark:text-[#A9BCD0]
                    "
                  >
                    Collection progress
                  </span>

                  <span
                    className="
                      font-bold
                      text-[#397F8A]
                      dark:text-[#58A4B0]
                    "
                  >
                    75%
                  </span>
                </div>


                <div
                  className="
                    h-2.5
                    rounded-full
                    overflow-hidden
                    bg-[#A9BCD0]/20
                    dark:bg-[#373F51]
                  "
                >
                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    whileInView={{
                      width: "75%",
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 1.3,
                      ease: "easeOut",
                    }}
                    className="
                      h-full
                      rounded-full
                      bg-[#58A4B0]
                      shadow-[0_0_12px_rgba(88,164,176,0.4)]
                    "
                  />
                </div>

              </div>


              {/* FOOTER DETAIL */}
              <div
                className="
                  mt-7
                  flex
                  flex-wrap
                  items-center
                  justify-center
                  md:justify-start
                  gap-4
                "
              >

                <div
                  className="
                    inline-flex
                    items-center
                    gap-2
                    text-xs
                    font-medium
                    text-[#397F8A]
                    dark:text-[#58A4B0]
                  "
                >
                  <Award size={15} />
                  More achievements soon
                </div>


                <ArrowUpRight
                  size={16}
                  className="
                    text-[#A9BCD0]
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
                />

              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Certificates;