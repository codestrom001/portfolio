import { motion } from "framer-motion";
import {
  Mail,
  ArrowUpRight,
} from "lucide-react";

function Contact() {
  const socials = [
    {
      name: "LinkedIn",
      link: "https://www.linkedin.com/in/lima-rahimzai-aa8690410",
      icon: "in",
    },

    {
      name: "Email",
      link: "mailto:limarahimzai@gmail.com",
      icon: <Mail size={22} />,
    },

    {
      name: "Facebook",
      link: "https://www.facebook.com/profile.php?id=61592411535068",
      icon: "f",
    },

    {
      name: "X",
      link: "https://x.com/Lima__Dev",
      icon: "𝕏",
    },
  ];

  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        px-6
        py-20
        bg-[#1B1B1E]
      "
    >

      {/* Background Glow */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[500px]
          h-[300px]
          rounded-full
          bg-[#58A4B0]/10
          blur-[120px]
          pointer-events-none
        "
      />

      <div className="relative max-w-5xl mx-auto">

        {/* Main Card */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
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
            relative
            overflow-hidden
            rounded-[2rem]
            border
            border-white/10
            bg-white/[0.035]
            backdrop-blur-2xl
            px-6
            py-10
            md:px-12
            md:py-12
            shadow-[0_30px_100px_rgba(0,0,0,0.35)]
          "
        >

          {/* Top Accent */}

          <div
            className="
              absolute
              top-0
              left-1/2
              -translate-x-1/2
              w-40
              h-px
              bg-gradient-to-r
              from-transparent
              via-[#58A4B0]
              to-transparent
            "
          />

          {/* Decorative Dot */}

          <div
            className="
              absolute
              top-7
              right-7
              w-2
              h-2
              rounded-full
              bg-[#58A4B0]
              shadow-[0_0_15px_#58A4B0]
            "
          />


          {/* Header */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.15,
              duration: 0.6,
            }}
            className="text-center"
          >

            {/* Status */}

            <div
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                border
                border-[#58A4B0]/20
                bg-[#58A4B0]/10
                text-[#58A4B0]
                text-xs
                font-semibold
                uppercase
                tracking-[0.2em]
              "
            >

              <span
                className="
                  w-1.5
                  h-1.5
                  rounded-full
                  bg-[#58A4B0]
                  shadow-[0_0_8px_#58A4B0]
                "
              />

              Available to Connect

            </div>


            {/* Title */}

            <h2
              className="
                mt-6
                text-4xl
                md:text-5xl
                lg:text-6xl
                font-bold
                tracking-tight
                text-[#D8DBE2]
              "
            >

              Let's Build

              <span className="text-[#58A4B0]">
                {" "}Something Amazing.
              </span>

            </h2>


            {/* Description */}

            <p
              className="
                max-w-2xl
                mx-auto
                mt-5
                text-[#A9BCD0]
                text-sm
                md:text-base
                leading-7
              "
            >
              Have an idea, project, or opportunity?
              Let's connect, exchange ideas, and turn
              something interesting into something real.
            </p>

          </motion.div>


          {/* Divider */}

          <div
            className="
              flex
              items-center
              gap-4
              mt-10
              mb-7
            "
          >

            <div className="h-px flex-1 bg-white/10" />

            <span
              className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-[#536174]
              "
            >
              Find Me Online
            </span>

            <div className="h-px flex-1 bg-white/10" />

          </div>


          {/* Social Cards */}

          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-4
              gap-3
            "
          >

            {socials.map((item, index) => (

              <motion.a
                key={item.name}
                href={item.link}
                target={
                  item.name === "Email"
                    ? undefined
                    : "_blank"
                }
                rel={
                  item.name === "Email"
                    ? undefined
                    : "noreferrer"
                }

                initial={{
                  opacity: 0,
                  y: 20,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                viewport={{
                  once: true,
                }}

                transition={{
                  delay: 0.3 + index * 0.08,
                  duration: 0.5,
                }}

                whileHover={{
                  y: -5,
                }}

                className="
                  group
                  relative
                  overflow-hidden
                  flex
                  items-center
                  gap-3
                  px-4
                  py-4
                  rounded-xl
                  border
                  border-white/10
                  bg-[#373F51]/50
                  text-[#D8DBE2]
                  transition-all
                  duration-300
                  hover:border-[#58A4B0]/50
                  hover:bg-[#58A4B0]/10
                "
              >

                {/* Hover Glow */}

                <div
                  className="
                    absolute
                    inset-0
                    bg-[#58A4B0]/5
                    opacity-0
                    group-hover:opacity-100
                    transition
                  "
                />


                {/* Icon */}

                <div
                  className="
                    relative
                    w-9
                    h-9
                    shrink-0
                    flex
                    items-center
                    justify-center
                    rounded-lg
                    bg-[#1B1B1E]
                    text-[#58A4B0]
                    border
                    border-white/5
                    text-lg
                    font-bold
                    transition
                    duration-300
                    group-hover:scale-110
                  "
                >

                  {item.icon}

                </div>


                {/* Text */}

                <div className="relative text-left">

                  <p
                    className="
                      text-sm
                      font-semibold
                      text-[#D8DBE2]
                      group-hover:text-[#58A4B0]
                      transition
                    "
                  >
                    {item.name}
                  </p>

                  <p
                    className="
                      text-[10px]
                      text-[#536174]
                      mt-0.5
                    "
                  >
                    Connect
                  </p>

                </div>


                {/* Arrow */}

                <ArrowUpRight
                  size={14}
                  className="
                    relative
                    ml-auto
                    text-[#536174]
                    opacity-0
                    -translate-x-1
                    translate-y-1
                    group-hover:opacity-100
                    group-hover:translate-x-0
                    group-hover:translate-y-0
                    group-hover:text-[#58A4B0]
                    transition-all
                    duration-300
                  "
                />

              </motion.a>

            ))}

          </div>


          {/* Email Address */}

          <div
            className="
              mt-8
              text-center
            "
          >

            <a
              href="mailto:limarahimzai@gmail.com"
              className="
                text-sm
                text-[#536174]
                hover:text-[#58A4B0]
                transition
              "
            >
              limarahimzai@gmail.com
            </a>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Contact;