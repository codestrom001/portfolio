import { useEffect, useState } from "react";


function GitHubSection() {

  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);


  useEffect(() => {

    fetch("https://api.github.com/users/codestrom001")
      .then(res => res.json())
      .then(data => {
        setProfile(data);
      })
      .catch(err => console.log(err));


    fetch("https://api.github.com/users/codestrom001/repos?sort=updated")
      .then(res => res.json())
      .then(data => {
        setRepos(data.slice(0,6));
      })
      .catch(err => console.log(err));


  }, []);


  return (

    <section
      id="github"
      className="
        px-6
        py-24
        bg-[#1B1B1E]
      "
    >


      <div className="
        max-w-6xl
        mx-auto
      ">


        <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          text-[#D8DBE2]
          text-center
          mb-12
        ">

          GitHub Activity

        </h2>





        {!profile ? (

          <p className="
            text-center
            text-[#58A4B0]
            text-xl
          ">

            Loading GitHub...

          </p>


        ) : (


          <div className="
            grid
            lg:grid-cols-3
            gap-8
          ">


            <div className="
              bg-white/[0.04]
              border
              border-white/10
              rounded-[2rem]
              p-8
              text-center
            ">


              <img

                src={profile.avatar_url}

                alt="GitHub profile"

                className="
                  w-28
                  h-28
                  rounded-full
                  mx-auto
                  border-4
                  border-[#58A4B0]
                "

              />


              <h3 className="
                mt-5
                text-2xl
                font-bold
                text-[#D8DBE2]
              ">

                {profile.name}

              </h3>



              <p className="
                mt-2
                text-[#58A4B0]
              ">

                @{profile.login}

              </p>



              <p className="
                mt-4
                text-[#A9BCD0]
              ">

                {profile.bio ||
                "Frontend Developer building modern web and AI projects."}

              </p>



              <div className="
                grid
                grid-cols-2
                gap-4
                mt-8
              ">


                <div className="
                  bg-[#373F51]
                  rounded-xl
                  p-4
                ">

                  <p className="
                    text-xl
                    font-bold
                    text-[#D8DBE2]
                  ">

                    {profile.public_repos}

                  </p>


                  <span className="
                    text-sm
                    text-[#A9BCD0]
                  ">

                    Repos

                  </span>


                </div>




                <div className="
                  bg-[#373F51]
                  rounded-xl
                  p-4
                ">

                  <p className="
                    text-xl
                    font-bold
                    text-[#D8DBE2]
                  ">

                    {profile.followers}

                  </p>


                  <span className="
                    text-sm
                    text-[#A9BCD0]
                  ">

                    Followers

                  </span>


                </div>


              </div>




              <div className="
                mt-8
                bg-[#373F51]
                rounded-2xl
                p-5
              ">


                <p className="
                  text-[#D8DBE2]
                  font-semibold
                  mb-4
                ">

                  Coding Activity

                </p>




                <div className="
                  grid
                  grid-cols-12
                  gap-2
                ">


                  {
                    Array.from({
                      length:48
                    }).map((_,index)=>(


                      <div

                        key={index}

                        className={`
                          w-3
                          h-3
                          rounded-sm
                          ${
                            index % 5 === 0
                            ? "bg-[#58A4B0]"
                            : index % 3 === 0
                            ? "bg-[#4361EE]"
                            : "bg-[#A9BCD0]/20"
                          }
                        `}

                      />


                    ))

                  }


                </div>




                <p className="
                  mt-4
                  text-sm
                  text-[#A9BCD0]
                ">

                  Building projects consistently 🚀

                </p>


              </div>


            </div>





            <div className="
              lg:col-span-2
              grid
              md:grid-cols-2
              gap-6
            ">


              {
                repos.map(repo => (

                  <div

                    key={repo.id}

                    className="
                      bg-white/[0.04]
                      border
                      border-white/10
                      rounded-[2rem]
                      p-6
                      hover:-translate-y-2
                      transition
                    "

                  >

                    <h3 className="
                      text-xl
                      font-bold
                      text-[#D8DBE2]
                    ">

                      {repo.name}

                    </h3>




                    <p className="
                      mt-3
                      text-[#A9BCD0]
                      text-sm
                    ">

                      {repo.description ||
                      "GitHub Project"}

                    </p>




                    <div className="
                      flex
                      justify-between
                      mt-5
                    ">


                      <span className="
                        text-[#58A4B0]
                      ">

                        ⭐ {repo.stargazers_count}

                      </span>



                      <a

                        href={repo.html_url}

                        target="_blank"

                        rel="noreferrer"

                        className="
                          text-[#58A4B0]
                        "

                      >

                        View →

                      </a>



                    </div>


                  </div>


                ))

              }


            </div>



          </div>


        )}




        <div className="
          text-center
          mt-12
        ">


          <a

            href="https://github.com/codestrom001"

            target="_blank"

            rel="noreferrer"

            className="
              inline-block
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

            View GitHub Profile 🚀

          </a>


        </div>



      </div>


    </section>

  );

}


export default GitHubSection;