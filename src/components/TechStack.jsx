import {
  Code2,
  Server,
  BrainCircuit,
  Cloud,
  Database,
  GitBranch,
} from "lucide-react";
import { motion } from "framer-motion";

function TechStack() {
  const categories = [
    {
      title: "Frontend",
      icon: <Code2 size={24} />,
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },

    {
      title: "Backend & Database",
      icon: <Server size={24} />,
      skills: [
        "Node.js",
        "APIs",
        "Supabase",
        "JSON",
        "Cloud Functions",
      ],
    },

    {
      title: "AI Development",
      icon: <BrainCircuit size={24} />,
      skills: [
        "OpenAI API",
        "OpenRouter",
        "AI Integration",
        "Google Cloud",
      ],
    },

    {
      title: "Tools & Deployment",
      icon: <Cloud size={24} />,
      skills: [
        "Git",
        "GitHub",
        "Netlify",
        "Vercel",
        "WordPress",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="px-6 pt-14 pb-24 bg-[#1B1B1E]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{
            opacity: 0,
            y: -40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="text-center mb-16"
        >
          <p
            className="
              text-[#58A4B0]
              uppercase
              tracking-[0.25em]
              text-sm
              font-semibold
            "
          >
            Skills
          </p>

          <h2
            className="
              mt-4
              text-4xl
              md:text-5xl
              font-bold
              text-[#D8DBE2]
            "
          >
            Technologies I Use
          </h2>
        </motion.div>

        {/* Cards */}
        <div
          className="
            grid
            md:grid-cols-2
            gap-8
          "
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className="
                group
                p-8
                rounded-[2rem]
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-xl
                transition-all
                duration-500
                hover:-translate-y-3
                hover:border-[#58A4B0]/60
                hover:shadow-[0_25px_60px_rgba(88,164,176,0.2)]
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-4
                  mb-6
                "
              >
                <div
                  className="
                    p-3
                    rounded-xl
                    bg-[#58A4B0]/10
                    text-[#58A4B0]
                  "
                >
                  {category.icon}
                </div>

                <h3
                  className="
                    text-2xl
                    font-bold
                    text-[#D8DBE2]
                  "
                >
                  {category.title}
                </h3>
              </div>

              <div
                className="
                  flex
                  flex-wrap
                  gap-3
                "
              >
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                      px-4
                      py-2
                      rounded-full
                      text-sm
                      text-[#A9BCD0]
                      bg-[#373F51]/40
                      border
                      border-white/5
                      transition
                      duration-300
                      group-hover:border-[#58A4B0]/40
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;