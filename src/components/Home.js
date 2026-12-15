
function Home() {
  return (
    <section id="home" className="home">

      <div className="home-text">

        <h4>Hello, I'm</h4>

        <h1>Bharanika D.</h1>

        <h3>
          Software Engineer | AI/ML Enthusiast
        </h3>

        <p>
          I am a Computer Science and Business Systems student
          passionate about Software Development, Artificial
          Intelligence, and building innovative solutions
          through technology.
        </p>

        <div className="buttons">
          <a href="#projects">
            <button>Explore My Work ↗</button>
          </a>

          <a href="#contact">
            <button className="contact-btn">
              Let's Connect
            </button>
          </a>
        </div>

      </div>

      <div className="home-image">
        <img src="/profile.jpg" alt="Bharanika D." />
      </div>

    </section>
  );
}

export default Home;
