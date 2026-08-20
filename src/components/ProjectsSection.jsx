import { ExternalLink, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

function ProjectsSection() {
  const projects = [
    {
      name: "PitchPilot",
      description:
        "An AI-powered startup validation platform for analyzing ideas and creating investor-ready pitches.",
      tech: ["React", "Tailwind", "Supabase", "OpenAI"],
      image: "/pitchpilot.PNG",
      live: "https://pitchpilot001.netlify.app/",
    },
    {
      name: "PopChoice",
      description:
        "An AI movie recommendation app that helps users discover movies with intelligent suggestions.",
      tech: ["React", "Supabase", "AI API", "Vite"],
      image: "/popchoice.PNG",
      live: "https://popchoice001.netlify.app/",
    },
    {
      name: "PollyGlot",
      description:
        "An AI-powered translation application built using modern AI technology.",
      tech: ["React", "OpenRouter", "Cloudflare"],
      image: "/pollyglot.PNG",
      live: "https://pollyglot-app.pollyglot-app-2026.workers.dev/",
    },
    {
      name: "MinnieFan",
      description:
        "A creative fan website with a clean design and responsive experience.",
      tech: ["React", "JavaScript", "CSS"],
      image: "/minniefan.PNG",
      live: "https://minniefan.netlify.app/",
    },
  ];

  return (
    <section
      id="projects"
      className="
        relative
        overflow-hidden
        px-6
        py-16
        bg-[#f5f7fa]
        dark:bg-[#1B1B1E]
        transition-colors
        duration-500
      "
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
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
            My Work
          </p>

          <h2
            className="
              mt-3
              text-3xl
              md:text-4xl
              font-bold
              text-[#1B1B1E]
              dark:text-[#D8DBE2]
            "
          >
            Featured Projects
          </h2>

          <p
            className="
              mt-3
              max-w-xl
              mx-auto
              text-sm
              text-[#536174]
              dark:text-[#A9BCD0]
            "
          >
            A selection of AI-powered applications and modern web
            experiences I have built.
          </p>
        </motion.div>


        {/* PROJECT GRID */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-4
          "
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="
                group
                overflow-hidden
                rounded-2xl

                bg-white
                dark:bg-[#222226]

                border
                border-[#A9BCD0]/30
                dark:border-white/10

                shadow-[0_8px_30px_rgba(27,27,30,0.08)]
                dark:shadow-[0_8px_30px_rgba(0,0,0,0.25)]

                transition-all
                duration-300

                hover:-translate-y-2
                hover:border-[#58A4B0]/60
                hover:shadow-[0_18px_45px_rgba(88,164,176,0.18)]
              "
            >

              {/* IMAGE */}
              <div
                className="
                  relative
                  h-32
                  sm:h-36
                  overflow-hidden

                  border-b
                  border-[#A9BCD0]/20
                  dark:border-white/10
                "
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="
                    w-full
                    h-full
                    object-cover

                    transition-transform
                    duration-500

                    group-hover:scale-105
                  "
                />

                <div
                  className="
                    absolute
                    inset-0

                    bg-gradient-to-t
                    from-black/30
                    via-transparent
                    to-transparent
                  "
                />

                {/* OPEN BUTTON */}
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name}`}
                  className="
                    absolute
                    top-3
                    right-3

                    flex
                    items-center
                    justify-center

                    w-8
                    h-8

                    rounded-lg

                    bg-white/90
                    dark:bg-[#1B1B1E]/90

                    text-[#397F8A]
                    dark:text-[#58A4B0]

                    opacity-0
                    translate-y-2

                    transition-all
                    duration-300

                    group-hover:opacity-100
                    group-hover:translate-y-0

                    hover:scale-110
                  "
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>


              {/* CONTENT */}
              <div className="p-4">

                <h3
                  className="
                    text-lg
                    font-bold

                    text-[#1B1B1E]
                    dark:text-[#D8DBE2]
                  "
                >
                  {project.name}
                </h3>

                <p
                  className="
                    mt-2

                    text-xs
                    leading-5

                    text-[#536174]
                    dark:text-[#A9BCD0]

                    min-h-[60px]
                  "
                >
                  {project.description}
                </p>


                {/* TECH */}
                <div
                  className="
                    mt-3
                    flex
                    flex-wrap
                    gap-1.5
                  "
                >
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="
                        px-2
                        py-1

                        rounded-md

                        text-[10px]
                        font-medium

                        bg-[#58A4B0]/10
                        text-[#397F8A]

                        dark:text-[#58A4B0]
                        dark:bg-[#58A4B0]/10

                        border
                        border-[#58A4B0]/15
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>


                {/* LIVE LINK */}
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    mt-4

                    flex
                    items-center
                    justify-between

                    text-xs
                    font-semibold

                    text-[#397F8A]
                    dark:text-[#58A4B0]

                    transition-colors
                    duration-300

                    hover:text-[#1B1B1E]
                    dark:hover:text-[#D8DBE2]
                  "
                >
                  View Project

                  <ExternalLink
                    size={14}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  />
                </a>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ProjectsSection;