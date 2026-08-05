import { ExternalLink, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

function ProjectsSection() {
  const projects = [
    {
      name: "PitchPilot",
      description:
        "An AI-powered startup validation platform that helps users analyze ideas, generate insights, and create investor-ready pitches.",
      tech: "React • Tailwind • Supabase • OpenAI",
      image: "/pitchpilot.PNG",
      live: "https://pitchpilot001.netlify.app/",
    },

    {
      name: "PopChoice",
      description:
        "An AI movie recommendation app that helps users discover movies with intelligent AI-powered suggestions.",
      tech: "React • Supabase • AI API • Vite",
      image: "/popchoice.PNG",
      live: "https://popchoice001.netlify.app/",
    },

    {
      name: "PollyGlot",
      description:
        "An AI translation application that helps users translate content using modern AI technology.",
      tech: "React • OpenRouter • Cloudflare",
      image: "/pollyglot.PNG",
      live: "https://pollyglot-app.pollyglot-app-2026.workers.dev/",
    },

    {
      name: "MinnieFan",
      description:
        "A creative fan website built with a clean design and responsive user experience.",
      tech: "React • JavaScript • CSS",
      image: "/minniefan.PNG",
      live: "https://minniefan.netlify.app/",
    },
  ];

  return (
    <section 
      id="projects"
      className="px-6 py-24 bg-[#1B1B1E]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="
            text-[#58A4B0]
            uppercase
            tracking-[0.25em]
            text-sm
            font-semibold
          ">
            My Work
          </p>

          <h2 className="
            mt-4
            text-4xl
            md:text-5xl
            font-bold
            text-[#D8DBE2]
          ">
            Featured Projects
          </h2>

          <p className="
            mt-5
            max-w-2xl
            mx-auto
            text-[#A9BCD0]
          ">
            AI-powered applications and modern web experiences built with
            creative ideas and modern technologies.
          </p>

        </motion.div>



        {/* Projects */}
        <div className="
          grid
          md:grid-cols-2
          gap-8
        ">

          {projects.map((project, index) => (

            <motion.div

              key={project.name}

              initial={{
                opacity:0,
                y:60
              }}

              whileInView={{
                opacity:1,
                y:0
              }}

              viewport={{
                once:true
              }}

              transition={{
                duration:0.6,
                delay:index * 0.15
              }}

              className="
                group
                relative
                overflow-hidden
                rounded-[2rem]
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-xl
                transition-all
                duration-500
                hover:-translate-y-4
                hover:border-[#58A4B0]/60
                hover:shadow-[0_30px_80px_rgba(88,164,176,0.25)]
              "
            >

              <div className="
                absolute
                inset-0
                bg-gradient-to-br
                from-[#58A4B0]/10
                via-transparent
                to-transparent
                opacity-0
                group-hover:opacity-100
                transition
                duration-500
              "/>


              <div className="
                relative
                h-72
                overflow-hidden
                rounded-t-[2rem]
              ">

                <img
                  src={project.image}
                  alt={project.name}
                  className="
                    w-full
                    h-full
                    object-cover
                    transition-all
                    duration-700
                    group-hover:scale-110
                  "
                />

                <div className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-[#1B1B1E]
                  via-transparent
                  opacity-80
                "/>

              </div>



              <div className="
                relative
                p-8
              ">

                <div className="
                  flex
                  items-center
                  gap-3
                  mb-4
                ">

                  <div className="
                    p-2
                    rounded-xl
                    bg-[#58A4B0]/10
                  ">

                    <Sparkles
                      size={18}
                      className="text-[#58A4B0]"
                    />

                  </div>


                  <h3 className="
                    text-2xl
                    font-bold
                    text-[#D8DBE2]
                  ">
                    {project.name}
                  </h3>

                </div>


                <p className="
                  text-[#A9BCD0]
                  leading-relaxed
                  text-sm
                ">
                  {project.description}
                </p>



                <div className="
                  mt-5
                  inline-block
                  px-4
                  py-2
                  rounded-full
                  bg-[#58A4B0]/10
                  border
                  border-[#58A4B0]/20
                ">

                  <span className="
                    text-xs
                    text-[#58A4B0]
                  ">
                    {project.tech}
                  </span>

                </div>



                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"

                  className="
                    mt-7
                    w-full
                    flex
                    justify-center
                    items-center
                    gap-2
                    py-3
                    rounded-xl
                    bg-[#58A4B0]
                    text-[#1B1B1E]
                    font-semibold
                    transition-all
                    duration-300
                    hover:scale-105
                    hover:shadow-xl
                  "
                >

                  <ExternalLink size={18}/>

                  Live Demo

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