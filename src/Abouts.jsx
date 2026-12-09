
import { useEffect, useRef } from 'react';
import './Abouts.css';

function Abouts() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const section = aboutRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add('about-visible');
          observer.unobserve(section);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const tools = [
    { name: 'After Effects', short: 'Ae', className: 'tool-ae' },
    { name: 'Premiere Pro', short: 'Pr', className: 'tool-pr' },
    { name: 'Photoshop', short: 'Ps', className: 'tool-ps' },
    { name: 'Animate', short: 'An', className: 'tool-an' },
    { name: 'Audition', short: 'Au', className: 'tool-au' }
  ];

  const goToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <section className="about-section" id="about" ref={aboutRef}>

      {/* BACKGROUND EFFECTS */}

      <div className="about-background-glow"></div>
      <div className="about-grid"></div>

      <div className="about-ribbon ribbon-one"></div>
      <div className="about-ribbon ribbon-two"></div>
      <div className="about-ribbon ribbon-three"></div>

      <div className="about-light-streak streak-one"></div>
      <div className="about-light-streak streak-two"></div>

      <div className="about-particle particle-one"></div>
      <div className="about-particle particle-two"></div>
      <div className="about-particle particle-three"></div>
      <div className="about-particle particle-four"></div>

      <div className="about-inner">

        {/* LEFT ABOUT CONTENT */}

        <div className="about-left">

          <span className="about-small-title">
            GET TO KNOW ME
          </span>

          <h2 className="about-heading">
            ABO<span>UT ME</span>
          </h2>

          <h4 className="about-subtitle">
            BEHIND THE FRAMES
          </h4>

          {/* PROFESSIONAL INTRODUCTION */}

          <p className="about-description">
            I'm Dhanya Kishor, a creative professional passionate
            about visual storytelling and digital design. My
            interests include{' '}
            <span className="intro-highlight">
              creative video editing
            </span>
            ,{' '}
            <span className="intro-highlight">
              motion design
            </span>
            , and{' '}
            <span className="intro-highlight">
              2d animation
            </span>
            , where I combine creativity and technical skills to
            bring ideas to life.

            <br />
            <br />

            I enjoy working on cinematic videos, motion graphics,
            posters, and animations, with a focus on visual details,
            storytelling, and engaging experiences. I'm continuously
            exploring new techniques and developing my creative skills.
          </p>

          <button
            className="about-button"
            onClick={goToContact}
          >
            LET’S CREATE
          </button>

        </div>

        {/* CENTER DIVIDER */}

        <div className="about-divider">
          <span></span>
        </div>

        {/* RIGHT TOOLS CONTENT */}

        <div className="about-right">

          <div className="tools-heading">
            <span>MY</span>
            <strong>TOOLS</strong>
          </div>

          <div className="tools-stage">

            <div className="tools-center-glow"></div>

            {/* INITIAL ROTATION + CONTINUOUS ROTATION */}

            <div className="tools-carousel-intro">

              <div className="tools-carousel">

                {tools.map((tool, index) => (
                  <div
                    className={`tool-item ${tool.className}`}
                    key={tool.name}
                    style={{ '--tool-index': index }}
                    title={tool.name}
                  >

                    <div className="tool-icon">
                      {tool.short}
                    </div>

                    <span className="tool-name">
                      {tool.name}
                    </span>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Abouts;
