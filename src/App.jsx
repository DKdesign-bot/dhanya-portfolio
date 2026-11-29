
import './App.css';

function App() {
  return (
    <div>

      {/* INTRO */}

      <section className="portfolio">

        <h1>DHANYA KISHOR</h1>

        <h2 className="portfolio-title">
          {"PORTFOLIO".split("").map((letter, index) => (
            <span
              className="letter"
              key={index}
              style={{ "--i": index }}
            >
              {letter}
            </span>
          ))}
        </h2>

        <p>CREATIVE VIDEO EDITOR & MOTION DESIGNER</p>

      </section>


      {/* ABOUT SECTION */}

      <section className="about">

        <div className="about-content">

          <span className="about-label">01 / ABOUT ME</span>

          <h2>
            CREATING
            <span> VISUAL STORIES.</span>
          </h2>

          <p className="about-description">
            I'm a creative video editor and motion designer
            passionate about turning ideas into visually engaging
            experiences. I create videos, motion graphics and
            cinematic visuals that bring stories to life.
          </p>

        </div>

      </section>

    </div>
  );
}

export default App;
