import { Code2, Rocket, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

function About() {
  const stats = [
    {
      icon: <Code2 size={22} />,
      number: "10+",
      title: "Projects Built",
    },
    {
      icon: <Rocket size={22} />,
      number: "15+",
      title: "Technologies",
    },
    {
      icon: <Sparkles size={22} />,
      number: "AI",
      title: "Future Focus",
    },
  ];

  return (
    <section 
      id="about"
      className="px-6 py-24 bg-[#1B1B1E]"
    >

      <div className="max-w-7xl mx-auto">


        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >

          <p className="
            text-[#58A4B0]
            uppercase
            tracking-[0.25em]
            text-sm
            font-semibold
          ">
            About Me
          </p>


          <h2 className="
            mt-4
            text-4xl
            md:text-5xl
            font-bold
            text-[#D8DBE2]
          ">
            Building Ideas Into Reality
          </h2>

        </motion.div>



        {/* Content */}
        <div className="
          grid
          md:grid-cols-2
          gap-10
          items-center
        ">


          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
              rounded-[2rem]
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-xl
              p-8
            "
          >

            <h3 className="
              text-3xl
              font-bold
              text-[#D8DBE2]
              mb-5
            ">
              My Journey
            </h3>


            <p className="
              text-[#A9BCD0]
              leading-8
            ">
              I am a Full Stack Developer passionate about creating modern
              websites and AI-powered applications. I enjoy turning ideas into
              real products using React, modern web technologies, and AI tools.
            </p>


            <p className="
              mt-5
              text-[#A9BCD0]
              leading-8
            ">
              My goal is to keep learning, build impactful digital experiences,
              and combine creativity with technology to solve real problems.
            </p>


          </motion.div>





          {/* Stats */}
          <div className="
            grid
            gap-5
          ">

            {stats.map((item, index) => (

              <motion.div
                key={index}

                initial={{
                  opacity:0,
                  x:60
                }}

                whileInView={{
                  opacity:1,
                  x:0
                }}

                viewport={{
                  once:true
                }}

                transition={{
                  duration:0.6,
                  delay:index * 0.15
                }}

                className="
                  flex
                  items-center
                  gap-5
                  p-6
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.04]
                  backdrop-blur-xl
                  hover:border-[#58A4B0]/60
                  transition
                "
              >

                <div className="
                  p-4
                  rounded-2xl
                  bg-[#58A4B0]/10
                  text-[#58A4B0]
                ">
                  {item.icon}
                </div>


                <div>

                  <h4 className="
                    text-3xl
                    font-bold
                    text-[#D8DBE2]
                  ">
                    {item.number}
                  </h4>


                  <p className="
                    text-[#A9BCD0]
                  ">
                    {item.title}
                  </p>

                </div>


              </motion.div>

            ))}

          </div>


        </div>


      </div>

    </section>
  );
}

export default About;