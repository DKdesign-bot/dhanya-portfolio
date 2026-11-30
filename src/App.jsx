
import './App.css';
import Abouts from './Abouts';
import Projects from './Projects';
import Contacts from './Contacts';

function App() {
  return (
    <>
      {/* TOP NAVIGATION */}

      <nav className="home-nav">
        <a href="#home">HOME</a>
        <a href="#about">ABOUT ME</a>
        <a href="#projects">PROJECTS</a>
        <a href="#contact">CONTACT</a>
      </nav>

      {/* HOME SECTION */}

      <section className="portfolio" id="home">
        <h1>DHANYA KISHOR</h1>

        <h2 className="portfolio-title">
          {'PORTFOLIO'.split('').map((letter, index) => (
            <span
              className="letter"
              key={index}
              style={{ '--i': index }}
            >
              {letter}
            </span>
          ))}
        </h2>

        <p>CREATIVE VIDEO EDITOR &amp; MOTION DESIGNER</p>
      </section>

      {/* ABOUT SECTION */}

      <Abouts />

      {/* MY PROJECTS SECTION */}

      <Projects />

      {/* CONTACT SECTION */}

      <Contacts />
    </>
  );
}

export default App;
