import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowDown } from "lucide-react";


function ScrollTop() {


  const [atTop, setAtTop] = useState(false);



  useEffect(() => {

    const handleScroll = () => {

      setAtTop(window.scrollY < 300);

    };


    window.addEventListener("scroll", handleScroll);


    return () => {

      window.removeEventListener("scroll", handleScroll);

    };


  }, []);




  const scroll = () => {


    if (atTop) {

      window.scrollTo({

        top: document.body.scrollHeight,

        behavior: "smooth"

      });

    } else {

      window.scrollTo({

        top: 0,

        behavior: "smooth"

      });

    }


  };




  return (

    <motion.button

      onClick={scroll}

      whileHover={{
        y:-5,
        scale:1.1
      }}

      whileTap={{
        scale:0.9
      }}

      className="
        fixed
        right-6
        bottom-6
        z-50
        w-12
        h-12
        rounded-full
        bg-[#58A4B0]
        text-[#1B1B1E]
        flex
        items-center
        justify-center
        shadow-xl
        transition
      "

    >

      {atTop ? (

        <ArrowDown size={24}/>

      ) : (

        <ArrowUp size={24}/>

      )}


    </motion.button>

  );

}


export default ScrollTop;