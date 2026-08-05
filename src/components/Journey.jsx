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
      icon: <Code2 size={20} />,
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
      icon: <BookOpen size={20} />,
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
      icon: <Rocket size={20} />,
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
      icon: <Trophy size={20} />,
      title: "CodeWeekend Bootcamp",
      text:
        "Completed an intensive Web & AI Bootcamp where I built real-world AI powered applications.",
      images: [
        "/cw.PNG",
      ],
    },

  ];



  const [active,setActive]=useState(0);

  return (

    <section 
      id="journey"
      className="bg-[#1B1B1E] py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">

        <motion.div

          initial={{opacity:0,y:-30}}

          whileInView={{opacity:1,y:0}}

          viewport={{once:true}}

          className="text-center mb-16"

        >

          <p className="
            uppercase 
            tracking-[0.3em] 
            text-[#58A4B0] 
            text-sm
          ">

            MY JOURNEY

          </p>

          <h2 className="
            text-5xl 
            font-bold 
            mt-3 
            text-[#D8DBE2]
          ">

            From Learning To Building

          </h2>

        </motion.div>




        {/* Timeline */}

        <div className="
          relative 
          flex 
          justify-between 
          items-center 
          mb-14
        ">

          <div className="
            absolute 
            h-[3px] 
            bg-[#373F51] 
            left-0 
            right-0 
            top-1/2 
            -translate-y-1/2
          "/>


          {journey.map((item,index)=>(

            <button

              key={item.year}

              onClick={()=>setActive(index)}

              className="
                relative 
                z-10 
                flex 
                flex-col 
                items-center
              "

            >

              <motion.div

                whileHover={{scale:1.1}}

                animate={{

                  backgroundColor:
                    active===index
                    ? "#58A4B0"
                    : "#373F51"

                }}

                className="
                  w-14
                  h-14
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


              <span className="
                mt-3 
                text-[#D8DBE2] 
                font-semibold
              ">

                {item.year}

              </span>


            </button>

          ))}


        </div>


        <AnimatePresence mode="wait">

          <motion.div

            key={active}

            initial={{
              opacity:0,
              y:30
            }}

            animate={{
              opacity:1,
              y:0
            }}

            exit={{
              opacity:0,
              y:-30
            }}

            transition={{
              duration:0.4
            }}

            className="
              bg-white/[0.05]
              border
              border-white/10
              rounded-[32px]
              p-8
              backdrop-blur-xl
              grid
              lg:grid-cols-2
              gap-10
              items-center
            "

          >

            <div>


              <span className="
                inline-flex
                items-center
                gap-2
                bg-[#58A4B0]/15
                text-[#58A4B0]
                px-4
                py-2
                rounded-full
                font-semibold
              ">

                {journey[active].icon}

                {journey[active].year}

              </span>



              <h3 className="
                text-4xl
                font-bold
                text-[#D8DBE2]
                mt-6
              ">

                {journey[active].title}

              </h3>



              <p className="
                mt-6
                text-[#A9BCD0]
                leading-8
                text-lg
              ">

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