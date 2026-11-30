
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
    { name: 'Ae', fullName: 'After Effects', className: 'ae' },
    { name: 'Pr', fullName: 'Premiere Pro', className: 'pr' },
    { name: 'Ps', fullName: 'Photoshop', className: 'ps' },
    { name: 'An', fullName: 'Animate', className: 'an' },
    { name: 'Au', fullName: 'Audition', className: 'au' },
  ];

  const goToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <section
      className="about-section"
      id="about"
      ref={aboutRef}
    >
      <div className="about-bg-glow about-glow-one"></div>
      <div className="about-bg-glow about-glow-two"></div>
      <div className="about-grid"></div>

      <div className="about-inner">
        <div className="about-left">
          <span className="about-eyebrow">
            GET TO KNOW ME
          </span>

          <h2 className="about-heading">
            ABOUT <span>ME</span>
          </h2>

          <p className="about-subtitle">
            BEHIND THE FRAMES
          </p>

          <div className="about-line"></div>

          <p className="about-intro">
            I'm <strong>Dhanya Kishor</strong> — a creative
            video editor and motion designer passionate
            about transforming ideas into visually
            engaging stories.
          </p>

          <p className="about-description about-desc-one">
            From cinematic editing and motion graphics
            to posters and animation, I love experimenting
            with creativity, visuals and storytelling.
          </p>

          <p className="about-description about-last">
            I'm always exploring new techniques, pushing
            creative boundaries and turning ideas into
            something memorable.
          </p>

          <button
            className="create-button"
            onClick={goToContact}
          >
            LET'S CREATE <span>→</span>
          </button>
        </div>

        <div className="about-right">
          <h2 className="tools-heading">
            MY <span>TOOLS</span>
          </h2>

          <div className="tools-stage">
            <div className="tools-orbit tools-orbit-one"></div>
            <div className="tools-orbit tools-orbit-two"></div>
            <div className="tools-center-glow"></div>

            <div className="tools-track">
              {tools.map((tool, index) => (
                <div
                  className={`tool-item ${tool.className}`}
                  key={tool.name}
                  style={{ '--tool-index': index }}
                >
                  <div className="tool-icon">
                    <span>{tool.name}</span>
                  </div>

                  <p>{tool.fullName}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="tools-caption">
            CREATIVITY POWERED BY THE RIGHT TOOLS
          </p>
        </div>
      </div>

      <div className="about-bottom-line"></div>
    </section>
  );
}

export default Abouts;
