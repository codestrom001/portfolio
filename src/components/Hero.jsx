import {
  ArrowRight,
  Code2,
  Sparkles,
  Send,
  DollarSign,
  Star,
} from "lucide-react";

import { useState } from "react";
import profile from "../assets/profile.jpg";

function Hero() {
  const [imageTransform, setImageTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)"
  );

  const handleImageMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 6;
    const rotateX = ((centerY - y) / centerY) * 6;

    setImageTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.025)`
    );
  };

  const handleImageLeave = () => {
    setImageTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)"
    );
  };

  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        overflow-hidden
        flex
        items-center
        px-5
        sm:px-8
        lg:px-12
        pt-16
        pb-16
        bg-[#f5f7fa]
        dark:bg-[#1B1B1E]
        transition-colors
        duration-500
      "
    >

      {/* Slow decorative animations */}
      <style>{`
        @keyframes heroDollarFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(-8deg);
          }
          50% {
            transform: translate3d(0, -10px, 0) rotate(8deg);
          }
        }

        @keyframes heroStarFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          50% {
            transform: translate3d(0, -9px, 0) rotate(15deg) scale(1.08);
          }
        }
      `}</style>

      {/* Background glow */}
      <div
        className="
          pointer-events-none
          absolute
          top-1/4
          left-1/4
          w-72
          h-72
          rounded-full
          bg-[#58A4B0]/10
          blur-[100px]
          dark:bg-[#58A4B0]/10
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          bottom-10
          right-10
          w-64
          h-64
          rounded-full
          bg-[#A9BCD0]/10
          blur-[100px]
        "
      />

      {/* =====================================================
          DOLLAR 1
      ===================================================== */}

      <DollarSign
        size={24}
        strokeWidth={1.7}
        className="
          pointer-events-none
          absolute
          left-[8%]
          top-[18%]
          z-20
          text-[#397F8A]
          dark:text-[#58A4B0]
        "
        style={{
          animation: "heroDollarFloat 6s ease-in-out infinite",
        }}
      />

      {/* =====================================================
          DOLLAR 2
      ===================================================== */}

      <DollarSign
        size={20}
        strokeWidth={1.5}
        className="
          pointer-events-none
          absolute
          left-[28%]
          bottom-[20%]
          z-20
          text-[#58A4B0]/70
          dark:text-[#A9BCD0]/70
        "
        style={{
          animation: "heroDollarFloat 8s ease-in-out infinite",
          animationDelay: "1.5s",
        }}
      />

      {/* =====================================================
          STAR 1
      ===================================================== */}

      <Star
        size={26}
        strokeWidth={1.6}
        className="
          pointer-events-none
          absolute
          right-[8%]
          bottom-[16%]
          z-20
          text-[#397F8A]
          dark:text-[#A9BCD0]
        "
        style={{
          animation: "heroStarFloat 7s ease-in-out infinite",
        }}
      />

      {/* =====================================================
          STAR 2
      ===================================================== */}

      <Star
        size={20}
        strokeWidth={1.5}
        className="
          pointer-events-none
          absolute
          right-[25%]
          top-[20%]
          z-20
          text-[#58A4B0]/70
          dark:text-[#58A4B0]/70
        "
        style={{
          animation: "heroStarFloat 9s ease-in-out infinite",
          animationDelay: "2s",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">

        <div
          className="
            grid
            lg:grid-cols-[0.35fr_0.65fr]
            items-center
            gap-10
            lg:gap-14
          "
        >

          {/* =====================================================
              IMAGE — LEFT
          ===================================================== */}

          <div
            className="
              relative
              flex
              justify-center
              lg:justify-start
              order-1
              animate-slide-right
            "
          >

            <div className="relative">

              {/* Outer frame */}
              <div
                className="
                  absolute
                  -inset-4
                  rounded-[2rem]
                  border
                  border-[#58A4B0]/25
                  rotate-6
                  transition-transform
                  duration-700
                  hover:rotate-3
                "
              />

              {/* Inner frame */}
              <div
                className="
                  absolute
                  -inset-2
                  rounded-[2rem]
                  border
                  border-[#A9BCD0]/40
                  -rotate-3
                  transition-transform
                  duration-700
                  hover:-rotate-1
                "
              />

              {/* Main image */}
              <div
                onMouseMove={handleImageMove}
                onMouseLeave={handleImageLeave}
                style={{
                  transform: imageTransform,
                  transformStyle: "preserve-3d",
                  transition:
                    "transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
                }}
                className="
                  relative
                  w-[250px]
                  h-[315px]
                  sm:w-[285px]
                  sm:h-[360px]
                  md:w-[320px]
                  md:h-[405px]
                  rounded-[1.7rem]
                  overflow-hidden
                  border
                  border-[#58A4B0]/40
                  bg-white
                  dark:bg-[#373F51]
                  shadow-[0_25px_60px_rgba(27,27,30,0.16)]
                  dark:shadow-[0_25px_60px_rgba(0,0,0,0.45)]
                  transition-shadow
                  duration-500
                  hover:shadow-[0_35px_80px_rgba(88,164,176,0.25)]
                  dark:hover:shadow-[0_35px_80px_rgba(88,164,176,0.18)]
                  cursor-pointer
                "
              >

                <img
                  src={profile}
                  alt="Lima Rahimzai"
                  className="
                    w-full
                    h-full
                    object-cover
                    transition-transform
                    duration-700
                    hover:scale-[1.04]
                  "
                />

                {/* Image overlay */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[#1B1B1E]/25
                    via-transparent
                    to-[#58A4B0]/5
                    pointer-events-none
                  "
                />

                {/* Hover shine */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    opacity-0
                    hover:opacity-100
                    transition-opacity
                    duration-500
                    bg-gradient-to-tr
                    from-transparent
                    via-white/10
                    to-transparent
                  "
                />

              </div>

              {/* Existing sparkle */}
              <Sparkles
                size={20}
                className="
                  absolute
                  -right-7
                  bottom-2
                  text-[#58A4B0]
                  animate-pulse
                "
              />

            </div>
          </div>


          {/* =====================================================
              TEXT — RIGHT
          ===================================================== */}

          <div
            className="
              order-2
              text-center
              animate-slide-left
              max-w-3xl
              mx-auto
              w-full
            "
          >

            {/* Status */}
            <div
              className="
                inline-flex
                items-center
                gap-2
                mb-5
                px-3
                py-1.5
                rounded-full
                border
                border-[#58A4B0]/20
                bg-[#58A4B0]/5
                text-[#397F8A]
                dark:text-[#58A4B0]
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

              <span
                className="
                  text-[11px]
                  font-semibold
                  tracking-[0.12em]
                  uppercase
                "
              >
                Web & AI Developer
              </span>

            </div>


            {/* Heading */}
            <h1
              className="
                mx-auto
                max-w-2xl
                text-3xl
                sm:text-4xl
                md:text-5xl
                lg:text-[3.5rem]
                font-bold
                leading-[1.08]
                tracking-tight
                text-[#1B1B1E]
                dark:text-[#D8DBE2]
              "
            >

              Hi, I'm Lima.

              <br />

              <span className="text-[#58A4B0]">
                I build digital experiences.
              </span>

            </h1>


            {/* Description */}
            <p
              className="
                mx-auto
                max-w-xl
                mt-5
                text-sm
                sm:text-base
                leading-7
                text-[#536174]
                dark:text-[#A9BCD0]
              "
            >
              A developer passionate about creating modern
              websites, AI-powered applications, and digital
              experiences that feel simple, useful, and alive.
            </p>


            {/* Tech tags */}
            <div
              className="
                mt-6
                flex
                flex-wrap
                justify-center
                gap-2
              "
            >

              {/* React */}
              <span
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  px-3
                  py-1.5
                  rounded-lg
                  bg-[#373F51]/5
                  dark:bg-[#D8DBE2]/5
                  border
                  border-[#A9BCD0]/20
                  text-xs
                  text-[#536174]
                  dark:text-[#A9BCD0]
                "
              >
                <Code2 size={13} />
                React
              </span>


              {/* AI */}
              <span
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  px-3
                  py-1.5
                  rounded-lg
                  bg-[#373F51]/5
                  dark:bg-[#D8DBE2]/5
                  border
                  border-[#A9BCD0]/20
                  text-xs
                  text-[#536174]
                  dark:text-[#A9BCD0]
                "
              >
                AI
              </span>


              {/* JavaScript */}
              <span
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  px-3
                  py-1.5
                  rounded-lg
                  bg-[#373F51]/5
                  dark:bg-[#D8DBE2]/5
                  border
                  border-[#A9BCD0]/20
                  text-xs
                  text-[#536174]
                  dark:text-[#A9BCD0]
                "
              >
                JavaScript
              </span>

            </div>


            {/* Buttons */}
            <div
              className="
                mt-8
                flex
                flex-wrap
                justify-center
                gap-3
              "
            >

              {/* Explore */}
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
                className="
                  group
                  flex
                  items-center
                  gap-2
                  px-5
                  py-2.5
                  rounded-xl
                  bg-[#58A4B0]
                  text-[#1B1B1E]
                  text-sm
                  font-semibold
                  shadow-lg
                  shadow-[#58A4B0]/20
                  hover:bg-[#A9BCD0]
                  hover:-translate-y-1
                  transition-all
                  duration-300
                "
              >

                Explore My Work

                <ArrowRight
                  size={17}
                  className="
                    group-hover:translate-x-1
                    transition-transform
                  "
                />

              </button>


              {/* Contact */}
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
                className="
                  flex
                  items-center
                  gap-2
                  px-5
                  py-2.5
                  rounded-xl
                  border
                  border-[#A9BCD0]/40
                  bg-white/60
                  dark:bg-[#373F51]/30
                  text-[#1B1B1E]
                  dark:text-[#D8DBE2]
                  text-sm
                  font-semibold
                  hover:border-[#58A4B0]
                  hover:text-[#58A4B0]
                  hover:-translate-y-1
                  transition-all
                  duration-300
                "
              >

                <Send size={16} />

                Let's Connect

              </button>

            </div>


            {/* Bottom detail */}
            <div
              className="
                mt-7
                flex
                items-center
                justify-center
                gap-2
                text-[11px]
                text-[#536174]
                dark:text-[#A9BCD0]/70
              "
            >

              <Sparkles
                size={13}
                className="text-[#58A4B0]"
              />

              Turning ideas into something real.

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;