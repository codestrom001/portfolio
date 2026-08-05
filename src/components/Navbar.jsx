import { Sparkles } from "lucide-react";


function Navbar() {


  const links = [

    {
      name: "Home",
      href: "#hero"
    },

    {
      name: "About",
      href: "#about"
    },

    {
      name: "Skills",
      href: "#skills"
    },

    {
      name: "Journey",
      href: "#journey"
    },

    {
      name: "Projects",
      href: "#projects"
    },

    {
      name: "Certificates",
      href: "#certificates"
    },

    {
      name: "GitHub",
      href: "#github"
    },

    {
      name: "Contact",
      href: "#contact"
    }

  ];



  return (

    <header className="
      fixed
      top-0
      left-0
      w-full
      z-50
      backdrop-blur-xl
      bg-[#1B1B1E]/70
      border-b
      border-white/10
    ">


      <nav className="
        max-w-7xl
        mx-auto
        flex
        items-center
        justify-center
        px-3
        sm:px-6
        py-4
        relative
      ">


        {/* Logo */}

        <a

          href="#hero"

          className="
            absolute
            left-3
            sm:left-6
            font-bold
            text-[#D8DBE2]
          "

        >


          {/* Mobile + Tablet Logo */}

          <span className="
            block
            md:hidden
            text-xl
          ">

            L.R

          </span>





          {/* Desktop Logo */}

          <span className="
            hidden
            md:block
            text-2xl
          ">

            Lima
            <span className="text-[#58A4B0]">
              Rahimzai
            </span>

          </span>


        </a>








        {/* Navigation Links */}

        <ul className="
          flex
          items-center
          gap-2
          sm:gap-4
          md:gap-8
        ">


          {links.map((item)=>(


            <li key={item.name}>


              <a

                href={item.href}

                className="
                  text-[10px]
                  sm:text-xs
                  md:text-base
                  text-[#A9BCD0]
                  font-medium
                  transition
                  hover:text-[#58A4B0]

                  relative

                  after:absolute
                  after:left-0
                  after:-bottom-2
                  after:h-[2px]
                  after:w-0
                  after:bg-[#58A4B0]
                  after:transition-all

                  hover:after:w-full
                "

              >

                {item.name}

              </a>


            </li>


          ))}


        </ul>








        {/* Right Icon */}

        <button

          className="
            absolute
            right-3
            sm:right-6
            text-[#58A4B0]
            hover:scale-110
            hover:rotate-12
            transition
            duration-300
          "

        >

          <Sparkles
            size={20}
            className="sm:w-6 sm:h-6"
          />

        </button>




      </nav>


    </header>

  );

}


export default Navbar;