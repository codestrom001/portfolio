import {
  Home,
  UserRound,
  Code2,
  Map,
  FolderKanban,
  Award,
  Mail,
  FileText,
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";

function GithubIcon({ size = 19, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.85 10.91.57.1.78-.25.78-.55v-2.1c-3.19.69-3.86-1.35-3.86-1.35-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.52-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.07.78 2.16v3.2c0 .3.2.65.79.54A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function Navbar() {
  const links = [
    {
      name: "Home",
      href: "#home",
      icon: Home,
    },
    {
      name: "About",
      href: "#about",
      icon: UserRound,
    },
    {
      name: "Skills",
      href: "#skills",
      icon: Code2,
    },
    {
      name: "Journey",
      href: "#journey",
      icon: Map,
    },
    {
      name: "Projects",
      href: "#projects",
      icon: FolderKanban,
    },
    {
      name: "Certificates",
      href: "#certificates",
      icon: Award,
    },
    {
      name: "GitHub",
      href: "#github",
      icon: GithubIcon,
    },

    // CV — ONLY NEW ITEM
    {
      name: "CV",
      href: "#cv",
      icon: FileText,
    },

    {
      name: "Contact",
      href: "#contact",
      icon: Mail,
    },
  ];

  return (
    <nav
      className="
        fixed
        bottom-5
        left-1/2
        -translate-x-1/2
        z-[9997]
        flex
        items-center
        gap-2
        px-3
        py-3
        rounded-2xl
        bg-white/90
        dark:bg-[#1B1B1E]/90
        backdrop-blur-2xl
        border
        border-black/10
        dark:border-white/10
        shadow-[0_15px_50px_rgba(0,0,0,0.15)]
        dark:shadow-[0_15px_50px_rgba(0,0,0,0.45)]
        transition-all
        duration-300
      "
    >
      {/* Theme Toggle */}

      <ThemeToggle />

      {/* Divider */}

      <div
        className="
          hidden
          sm:block
          w-px
          h-7
          bg-black/10
          dark:bg-white/10
          mx-1
        "
      />

      {/* Navigation */}

      <div className="flex items-center gap-1">
        {links.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.name}
              href={item.href}
              aria-label={item.name}
              className="
                group
                relative
                flex
                items-center
                justify-center
                w-10
                h-10
                sm:w-11
                sm:h-11
                rounded-xl
                text-[#536174]
                dark:text-[#A9BCD0]
                transition-all
                duration-300
                hover:bg-[#58A4B0]/10
                hover:text-[#58A4B0]
                hover:-translate-y-1
              "
            >
              {/* Icon */}

              <Icon
                size={19}
                strokeWidth={1.8}
                className="
                  transition-transform
                  duration-300
                  group-hover:scale-110
                "
              />

              {/* Tooltip */}

              <span
                className="
                  pointer-events-none
                  absolute
                  bottom-full
                  left-1/2
                  -translate-x-1/2
                  mb-3
                  whitespace-nowrap
                  rounded-lg
                  bg-[#373F51]
                  px-3
                  py-1.5
                  text-[11px]
                  font-medium
                  text-[#D8DBE2]
                  border
                  border-white/10
                  shadow-xl
                  opacity-0
                  scale-90
                  transition-all
                  duration-200
                  group-hover:opacity-100
                  group-hover:scale-100
                "
              >
                {item.name}

                {/* Tooltip Arrow */}

                <span
                  className="
                    absolute
                    left-1/2
                    -bottom-1
                    -translate-x-1/2
                    w-2
                    h-2
                    rotate-45
                    bg-[#373F51]
                    border-r
                    border-b
                    border-white/10
                  "
                />
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export default Navbar;