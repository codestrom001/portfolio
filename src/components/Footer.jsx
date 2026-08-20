function Footer() {
  return (
    <footer
      className="
        bg-[#1B1B1E]
        border-t
        border-white/10
        px-6
        py-5
        pl-6
        md:pl-10
        flex
        justify-start
        items-center
        text-sm
        text-[#A9BCD0]
      "
    >
      <p
        className="
          text-left
          transition-all
          duration-300
          hover:text-[#58A4B0]
        "
      >
        © {new Date().getFullYear()}{" "}
        <span
          className="
            text-[#D8DBE2]
            font-medium
            hover:text-[#58A4B0]
            transition-colors
            duration-300
          "
        >
          Powered by Lima Rahimzai
        </span>
      </p>
    </footer>
  );
}

export default Footer;