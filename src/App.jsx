
import './App.css';
import Abouts from './Abouts';
import Educations from './Educations';
import Projects from './Projects';
import Contacts from './Contacts';
import Thanks from './Thanks';

function App() {
  return (
    <>
      <nav className="home-nav">
        <a href="#home">HOME</a>
        <a href="#about">ABOUT ME</a>
        <a href="#education">EDUCATION</a>
        <a href="#projects">PROJECTS</a>
        <a href="#contact">CONTACT</a>
        <a href="#thanks">THANKS</a>
      </nav>

      {/* HOME SECTION */}
      <section className="portfolio" id="home">

        {/* PORTFOLIO TITLE */}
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

      </section>

      {/* ABOUT */}
      <Abouts />

      {/* EDUCATION */}
      <Educations />

      {/* PROJECTS */}
      <Projects />

      {/* CONTACT */}
      <Contacts />
      
      <Thanks />
    </>
  );
}

export default App;
