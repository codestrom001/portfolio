import { motion } from "framer-motion";
import { Hammer, Sparkles } from "lucide-react";


function Certificates() {

  return (

    <section
      id="certificates"
      className="
        px-6
        py-24
        bg-[#1B1B1E]
        overflow-hidden
      "
    >


      <div className="
        max-w-5xl
        mx-auto
      ">


        <motion.div

          initial={{
            opacity:0,
            y:-30
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          className="
            text-center
            mb-14
          "

        >

          <p className="
            text-[#58A4B0]
            uppercase
            tracking-[0.3em]
            text-sm
          ">
            Achievements
          </p>


          <h2 className="
            mt-4
            text-4xl
            md:text-5xl
            font-bold
            text-[#D8DBE2]
          ">
            Certificates
          </h2>


        </motion.div>




        <motion.div

          initial={{
            opacity:0,
            scale:0.9
          }}

          whileInView={{
            opacity:1,
            scale:1
          }}

          viewport={{
            once:true
          }}

          className="
            relative
            rounded-[2.5rem]
            border
            border-white/10
            bg-white/[0.04]
            backdrop-blur-xl
            p-10
            text-center
            overflow-hidden
          "

        >



          <motion.div

            animate={{
              y:[0,-15,0],
              rotate:[0,10,-10,0]
            }}

            transition={{
              duration:4,
              repeat:Infinity
            }}

            className="
              absolute
              top-8
              right-10
              text-[#58A4B0]
            "

          >

            <Sparkles size={35}/>

          </motion.div>





          <div className="
            flex
            justify-center
            mb-8
          ">


            <motion.div

              animate={{
                y:[0,-8,0]
              }}

              transition={{
                duration:2,
                repeat:Infinity
              }}

              className="
                relative
              "

            >

              <div className="
                w-40
                h-48
                border-4
                border-[#58A4B0]
                rounded-t-xl
                flex
                flex-col
                justify-end
                items-center
                gap-4
                p-5
              ">


                <div className="
                  grid
                  grid-cols-3
                  gap-3
                ">

                  <span className="
                    w-5
                    h-5
                    bg-[#58A4B0]/60
                    rounded
                  "/>

                  <span className="
                    w-5
                    h-5
                    bg-[#58A4B0]/60
                    rounded
                  "/>

                  <span className="
                    w-5
                    h-5
                    bg-[#58A4B0]/60
                    rounded
                  "/>


                </div>


                <div className="
                  w-10
                  h-14
                  bg-[#58A4B0]/40
                  rounded-t-lg
                "/>


              </div>



              <motion.div

                animate={{
                  rotate:[-10,10,-10]
                }}

                transition={{
                  duration:2,
                  repeat:Infinity
                }}

                className="
                  absolute
                  -right-10
                  top-5
                  text-[#D8DBE2]
                "

              >

                <Hammer size={45}/>

              </motion.div>


            </motion.div>


          </div>





          <h3 className="
            text-3xl
            font-bold
            text-[#D8DBE2]
          ">

            Certificates Under Construction

          </h3>



          <p className="
            mt-4
            text-[#A9BCD0]
            max-w-xl
            mx-auto
          ">

            New achievements and certificates are being prepared.
            More milestones will be added soon.

          </p>





          <div className="
            mt-8
            max-w-md
            mx-auto
          ">


            <div className="
              flex
              justify-between
              text-sm
              text-[#A9BCD0]
              mb-2
            ">

              <span>
                Progress
              </span>

              <span>
                75%
              </span>

            </div>



            <div className="
              h-3
              bg-[#373F51]
              rounded-full
              overflow-hidden
            ">

              <motion.div

                initial={{
                  width:0
                }}

                whileInView={{
                  width:"75%"
                }}

                transition={{
                  duration:1.5
                }}

                className="
                  h-full
                  bg-[#58A4B0]
                  rounded-full
                "

              />


            </div>


          </div>





          <div className="
            mt-8
            inline-flex
            items-center
            gap-2
            px-6
            py-3
            rounded-full
            bg-[#58A4B0]/20
            text-[#58A4B0]
            font-semibold
          ">

            🚀 Coming Soon

          </div>



        </motion.div>



      </div>


    </section>

  );

}


export default Certificates;