import { ArrowRight, Code2, Sparkles, Send } from "lucide-react";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 pt-20"
    >

      <div className="max-w-7xl mx-auto w-full">

        <div className="
          grid
          md:grid-cols-2
          items-center
          gap-16
          pt-16
          md:pt-0
        ">


          {/* Image */}
          <div className="
            flex
            justify-center
            animate-slide-right
            order-1
            md:order-2
          ">

            <div className="
              w-76
              h-76
              md:w-[390px]
              md:h-[390px]
              rounded-3xl
              overflow-hidden
              border
              border-[#373F51]
              shadow-xl
              hover:scale-105
              transition
              duration-500
            ">

              <img
                src={profile}
                alt="Lima Rahimzai"
                className="
                  w-full
                  h-full
                  object-cover
                "
              />

            </div>

          </div>



          {/* Text */}
          <div className="
            text-center
            animate-slide-left
            order-2
            md:order-1
          ">

            <div className="
              flex
              justify-center
              items-center
              gap-3
              text-[#58A4B0]
              mb-6
            ">

              <Code2 size={20} />

              <p className="
                text-sm
                font-medium
                tracking-[0.2em]
                uppercase
              ">
                Developer • Creator
              </p>

              <Sparkles size={20} />

            </div>



            <h1 className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              font-bold
              leading-tight
              text-[#D8DBE2]
            ">

              Turning ideas
              <br />

              into

              <span className="text-[#58A4B0]">
                {" "}digital reality.
              </span>

            </h1>



            <p className="
              mt-6
              mx-auto
              max-w-md
              text-base
              text-[#A9BCD0]
            ">
              Creating intelligent experiences with code,
              creativity, and modern technology.
            </p>



            <div className="
              mt-10
              flex
              justify-center
              gap-4
            ">


              <button className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-[#58A4B0]
                px-6
                py-3
                font-semibold
                text-[#1B1B1E]
                hover:bg-[#A9BCD0]
                transition
              ">

                Projects
                <ArrowRight size={18}/>

              </button>



              <button className="
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-[#373F51]
                px-6
                py-3
                font-semibold
                text-[#D8DBE2]
                hover:border-[#58A4B0]
                hover:text-[#58A4B0]
                transition
              ">

                <Send size={18}/>
                Contact

              </button>


            </div>


          </div>


        </div>

      </div>

    </section>
  );
}

export default Hero;