
import './Educations.css';
import { useEffect, useRef, useState } from 'react';

const education = [
  {
    title: 'SSLC',
    institution: 'G. V. H. S. S. Iriyanni',
    icon: 'school',
  },
  {
    title: 'Higher Secondary',
    institution: 'C. H. S. S. Chattanchal',
    icon: 'books',
  },
  {
    title: 'BSc Computer Science',
    institution: 'Government College Kasaragod',
    icon: 'degree',
  },
  {
    title: 'Diploma in Motion Graphics',
    institution: 'DreamZone, Kasaragod',
    icon: 'creative',
  },
];

function QualificationIcon({ type }) {
  if (type === 'school') {
    return (
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M8 23L32 11L56 23L32 35L8 23Z" />
        <path d="M17 29V43C17 43 23 51 32 51C41 51 47 43 47 43V29" />
        <path d="M56 23V40" />
        <circle cx="56" cy="44" r="3" />
      </svg>
    );
  }

  if (type === 'books') {
    return (
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M12 15H44V51H12V15Z" />
        <path d="M20 15V51" />
        <path d="M44 21H52V51H20" />
        <path d="M27 27H37" />
        <path d="M27 34H37" />
        <path d="M27 41H37" />
      </svg>
    );
  }

  if (type === 'degree') {
    return (
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M7 22L32 10L57 22L32 34L7 22Z" />
        <path d="M17 29V43C17 43 23 51 32 51C41 51 47 43 47 43V29" />
        <path d="M57 22V40" />
        <path d="M48 48L54 54L60 48" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M12 48L17 34L42 9L55 22L30 47L16 52L12 48Z" />
      <path d="M35 16L48 29" />
      <path d="M17 34L30 47" />
      <path d="M10 56H54" />
    </svg>
  );
}

function GraduationIllustration() {
  return (
    <div className="education-illustration">
      <img
        src="/images/education-books.png"
        alt="Graduation cap and books"
      />
    </div>
  );
}

function Educations() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`education-section ${isVisible ? 'education-visible' : ''}`}
      id="education"
    >
      <div className="education-grid"></div>
      <div className="education-particles"></div>
      <div className="education-glow education-glow-one"></div>
      <div className="education-glow education-glow-two"></div>

      <div className="education-container">
        <div className="education-left">
          <p className="education-eyebrow">MY ACADEMIC JOURNEY</p>

          <h1 className="education-heading">
            <span>EDU</span>
            <span className="education-purple">CATION</span>
          </h1>

          <p className="education-tagline">
            LEARNING <span>•</span> GROWING <span>•</span> EXPLORING
          </p>

          <GraduationIllustration />
        </div>

        <div className="education-right">
          <div className="education-timeline">
            <div className="education-timeline-line"></div>

            {education.map((item, index) => (
              <div
                className="education-timeline-item"
                key={item.title}
                style={{ '--card-index': index }}
              >
                <span className="education-timeline-point"></span>

                <article className="education-card">
                  <div className="education-card-icon">
                    <QualificationIcon type={item.icon} />
                  </div>

                  <div className="education-card-divider"></div>

                  <div className="education-card-content">
                    <h2>{item.title}</h2>
                    <p>{item.institution}</p>
                    <span className="education-card-accent"></span>
                  </div>

                  <div className="education-card-stripes"></div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Educations;
