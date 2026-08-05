import { motion } from "framer-motion";
import { Mail, Globe, Rocket } from "lucide-react";


function Contact() {


  const socials = [

    {
      name: "LinkedIn",
      link: "https://www.linkedin.com/in/lima-rahimzai-aa8690410",
      icon: "in"
    },

    {
      name: "YaganKar",
      link: "https://yagankar.com/profiles/LimaRahimzai",
      icon: <Globe size={30} />
    },

    {
      name: "Facebook",
      link: "https://www.facebook.com/profile.php?id=61592411535068",
      icon: "f"
    },

    {
      name: "X",
      link: "https://x.com/Code_Strom",
      icon: "𝕏"
    }

  ];



  return (

    <section
      id="contact"
      className="
      px-6
      py-24
      bg-[#1B1B1E]
      "
    >


      <div className="
        max-w-5xl
        mx-auto
      ">


        <motion.div

          initial={{
            opacity:0,
            y:40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:0.6
          }}

          className="
          rounded-[2.5rem]
          border
          border-white/10
          bg-white/[0.04]
          backdrop-blur-xl
          p-10
          text-center
          "

        >


          <p className="
          text-[#58A4B0]
          uppercase
          tracking-[0.3em]
          text-sm
          ">
            Contact
          </p>



          <h2 className="
          mt-4
          text-4xl
          md:text-5xl
          font-bold
          text-[#D8DBE2]
          flex
          justify-center
          items-center
          gap-3
          ">

            Let's Build Something Amazing

            <Rocket 
              size={34}
              className="text-[#58A4B0]"
            />

          </h2>




          <p className="
          mt-5
          text-[#A9BCD0]
          ">

            Have an idea, project, or opportunity?
            Let's connect and create something great together.

          </p>




          <a

            href="mailto:limarahimzai@gmail.com"

            className="
            inline-flex
            items-center
            gap-3
            mt-8
            px-8
            py-4
            rounded-full
            bg-[#58A4B0]
            text-[#1B1B1E]
            font-bold
            hover:scale-105
            transition
            "

          >

            <Mail size={22}/>

            Email Me

          </a>





          <div className="
          grid
          grid-cols-2
          md:grid-cols-4
          gap-5
          mt-12
          ">


            {socials.map((item)=>(


              <motion.a

                key={item.name}

                href={item.link}

                target="_blank"

                rel="noreferrer"

                whileHover={{
                  y:-8
                }}

                className="
                flex
                flex-col
                items-center
                gap-3
                p-6
                rounded-2xl
                bg-[#373F51]
                text-[#D8DBE2]
                hover:text-[#58A4B0]
                transition
                "

              >


                <div className="
                text-3xl
                font-bold
                ">

                  {item.icon}

                </div>



                <span className="
                font-semibold
                ">

                  {item.name}

                </span>


              </motion.a>


            ))}


          </div>


        </motion.div>


      </div>


    </section>

  );

}


export default Contact;