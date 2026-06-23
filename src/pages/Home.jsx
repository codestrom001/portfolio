import p from "../assets/p.png";

function Home() {
  return (
    <main className="home">

      <section className="hero">

        <div className="hero-image-left">
          <img src={p} alt="Lima Rahimzai" />
        </div>

        <div className="hero-text">
          <h1>Hi, I'm Lima Rahimzai</h1>
          <h2>Frontend Developer | React Developer | AI Learner</h2>

          <p>
            I build modern, responsive, and interactive web applications using React.
          </p>

          <div className="hero-buttons">
            <a href="/projects" className="btn">View Projects</a>
            <a href="/contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>

      </section>

    </main>
  );
}

export default Home;