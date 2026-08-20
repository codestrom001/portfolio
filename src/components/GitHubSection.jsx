import { useEffect, useState } from "react";
import {
  GitFork,
  Star,
  ExternalLink,
  Users,
  FolderGit2,
} from "lucide-react";

function GitHubIcon({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.13c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18A10.93 10.93 0 0 1 12 6.75c.97 0 1.94.13 2.85.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.03.78 2.08v3.08c0 .3.2.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function GitHubSection() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    const username = "LimaDev001";

    fetch(`https://api.github.com/users/${username}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("GitHub profile not found");
        }

        return res.json();
      })
      .then((data) => {
        setProfile(data);
      })
      .catch((err) => {
        console.error("GitHub profile error:", err);
        setError(true);
      });

    fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=4`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("GitHub repositories not found");
        }

        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data);
        } else {
          setRepos([]);
        }
      })
      .catch((err) => {
        console.error("GitHub repositories error:", err);
        setRepos([]);
      });
  }, []);

  return (
    <section
      id="github"
      className="
        px-6
        py-16
        bg-[#f5f7fa]
        dark:bg-[#1B1B1E]
        transition-colors
        duration-500
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-10">
          <p
            className="
              text-[#397F8A]
              dark:text-[#58A4B0]
              uppercase
              tracking-[0.25em]
              text-xs
              font-semibold
            "
          >
            Open Source
          </p>

          <h2
            className="
              mt-2
              text-3xl
              md:text-4xl
              font-bold
              text-[#1B1B1E]
              dark:text-[#D8DBE2]
            "
          >
            GitHub Activity
          </h2>
        </div>

        {/* ERROR */}
        {error ? (
          <div className="text-center">
            <p className="text-[#536174] dark:text-[#A9BCD0]">
              GitHub profile is currently unavailable.
            </p>

            <a
              href="https://github.com/LimaDev001"
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                mt-5
                px-5
                py-2.5
                rounded-xl
                bg-[#58A4B0]
                text-[#1B1B1E]
                font-semibold
                text-sm
                hover:scale-105
                transition
              "
            >
              <GitHubIcon size={17} />
              Open GitHub
            </a>
          </div>
        ) : !profile ? (
          <div
            className="
              text-center
              py-16
              text-[#397F8A]
              dark:text-[#58A4B0]
            "
          >
            Loading GitHub...
          </div>
        ) : (
          <div
            className="
              grid
              lg:grid-cols-[0.9fr_2.1fr]
              gap-5
              items-stretch
            "
          >

            {/* PROFILE CARD */}
            <div
              className="
                rounded-2xl
                border
                border-[#A9BCD0]/30
                dark:border-white/10
                bg-white
                dark:bg-white/[0.04]
                p-5
                flex
                flex-col
                justify-between
                shadow-[0_8px_30px_rgba(27,27,30,0.08)]
                dark:shadow-none
              "
            >
              <div>

                {/* PROFILE */}
                <div className="flex items-center gap-4">
                  <img
                    src={profile.avatar_url}
                    alt="Lima GitHub profile"
                    className="
                      w-14
                      h-14
                      rounded-xl
                      border
                      border-[#58A4B0]/50
                    "
                  />

                  <div>
                    <h3
                      className="
                        text-lg
                        font-bold
                        text-[#1B1B1E]
                        dark:text-[#D8DBE2]
                      "
                    >
                      {profile.name || "Lima Rahimzai"}
                    </h3>

                    <p
                      className="
                        text-xs
                        text-[#397F8A]
                        dark:text-[#58A4B0]
                        mt-1
                      "
                    >
                      @{profile.login}
                    </p>
                  </div>
                </div>

                {/* BIO */}
                <p
                  className="
                    mt-4
                    text-sm
                    leading-6
                    text-[#536174]
                    dark:text-[#A9BCD0]
                  "
                >
                  {profile.bio ||
                    "Web & AI Developer building modern web and AI projects."}
                </p>

                {/* STATS */}
                <div
                  className="
                    grid
                    grid-cols-2
                    gap-3
                    mt-5
                  "
                >
                  <div
                    className="
                      rounded-xl
                      bg-[#58A4B0]/5
                      dark:bg-[#373F51]/60
                      p-3
                    "
                  >
                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        text-[#397F8A]
                        dark:text-[#58A4B0]
                      "
                    >
                      <FolderGit2 size={15} />
                      <span className="text-xs">Repos</span>
                    </div>

                    <p
                      className="
                        mt-2
                        text-xl
                        font-bold
                        text-[#1B1B1E]
                        dark:text-[#D8DBE2]
                      "
                    >
                      {profile.public_repos}
                    </p>
                  </div>

                  <div
                    className="
                      rounded-xl
                      bg-[#58A4B0]/5
                      dark:bg-[#373F51]/60
                      p-3
                    "
                  >
                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        text-[#397F8A]
                        dark:text-[#58A4B0]
                      "
                    >
                      <Users size={15} />
                      <span className="text-xs">Followers</span>
                    </div>

                    <p
                      className="
                        mt-2
                        text-xl
                        font-bold
                        text-[#1B1B1E]
                        dark:text-[#D8DBE2]
                      "
                    >
                      {profile.followers}
                    </p>
                  </div>
                </div>
              </div>

              {/* GITHUB BUTTON */}
              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
                className="
                  mt-5
                  w-full
                  flex
                  items-center
                  justify-center
                  gap-2
                  py-2.5
                  rounded-xl
                  border
                  border-[#58A4B0]/30
                  text-[#397F8A]
                  dark:text-[#58A4B0]
                  text-sm
                  font-semibold
                  hover:bg-[#58A4B0]
                  hover:text-[#1B1B1E]
                  transition-all
                  duration-300
                "
              >
                <GitHubIcon size={16} />
                View Profile
                <ExternalLink size={14} />
              </a>
            </div>

            {/* REPOSITORIES */}
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                gap-5
              "
            >
              {repos.length > 0 ? (
                repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      group
                      relative
                      rounded-2xl
                      border
                      border-[#A9BCD0]/30
                      dark:border-white/10
                      bg-white
                      dark:bg-white/[0.04]
                      p-5
                      flex
                      flex-col
                      justify-between
                      min-h-[170px]
                      shadow-[0_8px_30px_rgba(27,27,30,0.08)]
                      dark:shadow-none
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-[#58A4B0]/60
                      hover:bg-[#58A4B0]/5
                    "
                  >
                    <div>
                      <div
                        className="
                          flex
                          items-start
                          justify-between
                          gap-3
                        "
                      >
                        <div
                          className="
                            w-9
                            h-9
                            rounded-xl
                            flex
                            items-center
                            justify-center
                            bg-[#58A4B0]/10
                            text-[#397F8A]
                            dark:text-[#58A4B0]
                          "
                        >
                          <GitHubIcon size={17} />
                        </div>

                        <ExternalLink
                          size={16}
                          className="
                            text-[#536174]/50
                            dark:text-[#A9BCD0]/50
                            group-hover:text-[#58A4B0]
                            transition
                          "
                        />
                      </div>

                      <h3
                        className="
                          mt-4
                          text-base
                          font-bold
                          text-[#1B1B1E]
                          dark:text-[#D8DBE2]
                          group-hover:text-[#397F8A]
                          dark:group-hover:text-[#58A4B0]
                          transition
                        "
                      >
                        {repo.name}
                      </h3>

                      <p
                        className="
                          mt-2
                          text-xs
                          leading-5
                          text-[#536174]
                          dark:text-[#A9BCD0]
                          line-clamp-2
                        "
                      >
                        {repo.description ||
                          "A project built and shared on GitHub."}
                      </p>
                    </div>

                    {/* REPO INFO */}
                    <div
                      className="
                        flex
                        items-center
                        justify-between
                        mt-5
                        text-xs
                        text-[#536174]
                        dark:text-[#A9BCD0]
                      "
                    >
                      <span
                        className="
                          px-2.5
                          py-1
                          rounded-lg
                          bg-[#58A4B0]/10
                          text-[#397F8A]
                          dark:text-[#58A4B0]
                        "
                      >
                        {repo.language || "Code"}
                      </span>

                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Star size={13} />
                          {repo.stargazers_count}
                        </span>

                        <span className="flex items-center gap-1">
                          <GitFork size={13} />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </a>
                ))
              ) : (
                <div
                  className="
                    sm:col-span-2
                    flex
                    items-center
                    justify-center
                    min-h-[250px]
                    rounded-2xl
                    border
                    border-[#A9BCD0]/30
                    dark:border-white/10
                    bg-white
                    dark:bg-white/[0.04]
                    text-[#536174]
                    dark:text-[#A9BCD0]
                  "
                >
                  No public repositories available.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default GitHubSection;