import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


function ImageSlider({ images = [], title }) {

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);


  if (!images.length) return null;


  const nextImage = () => {
    setDirection(1);

    setCurrent((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };


  const previousImage = () => {
    setDirection(-1);

    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };


  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),

    center: {
      x: 0,
      opacity: 1,
    },

    exit: (direction) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  };


  return (

    <div className="mt-6">

      <div className="
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/10
      ">


        <AnimatePresence
          mode="wait"
          custom={direction}
        >

          <motion.img

            key={current}

            src={images[current]}

            alt={title}

            custom={direction}

            variants={variants}

            initial="enter"

            animate="center"

            exit="exit"

            transition={{
              duration:0.4,
              ease:"easeInOut"
            }}

            className="
              w-full
              h-64
              md:h-72
              object-cover
            "

          />

        </AnimatePresence>




        {images.length > 1 && (

          <>

            <button
              onClick={previousImage}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                w-10
                h-10
                rounded-full
                bg-black/50
                backdrop-blur-md
                text-white
                flex
                items-center
                justify-center
                hover:bg-[#58A4B0]
                hover:text-[#1B1B1E]
                transition
              "
            >
              <ChevronLeft size={22}/>
            </button>



            <button
              onClick={nextImage}
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                w-10
                h-10
                rounded-full
                bg-black/50
                backdrop-blur-md
                text-white
                flex
                items-center
                justify-center
                hover:bg-[#58A4B0]
                hover:text-[#1B1B1E]
                transition
              "
            >
              <ChevronRight size={22}/>
            </button>



            <div className="
              absolute
              bottom-4
              left-1/2
              -translate-x-1/2
              px-4
              py-1
              rounded-full
              bg-black/60
              text-white
              text-sm
              backdrop-blur-md
            ">
              {current + 1} / {images.length}
            </div>


          </>

        )}


      </div>

    </div>

  );
}


export default ImageSlider;