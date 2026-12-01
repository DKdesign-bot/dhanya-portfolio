
import { useEffect, useState } from 'react';
import './Projects.css';

const categories = [
  {
    id: 'motion',
    name: 'Motion Graphics',
    image: '/images/motion-graphics.png',
    files: Array.from({ length: 6 }, (_, i) => `/ae/video${i + 1}.mp4`),
  },
  {
    id: 'video',
    name: 'Video Editing',
    image: '/images/video-editing.png',
    files: Array.from({ length: 5 }, (_, i) => `/pr/video${i + 1}.mp4`),
  },
  {
    id: 'posters',
    name: 'Posters',
    image: '/images/posters.png',
    files: Array.from({ length: 3 }, (_, i) => `/images/poster${i + 1}.png`),
  },
  {
    id: 'animation',
    name: 'Animation',
    image: '/images/animation.png',
    files: ['/animate/video1.mp4'],
  },
  {
    id: 'audio',
    name: 'Audio',
    image: '/images/audio.png',
    files: ['/audio/video1.wav'],
  },
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showBack, setShowBack] = useState(false);

  const currentCategory = categories.find(
    (category) => category.id === activeCategory
  );

  useEffect(() => {
    if (!activeCategory) {
      setShowBack(false);
      return;
    }

    setShowBack(false);

    const count = currentCategory?.files.length || 1;
    const delay = 650 + (count - 1) * 180 + 150;

    const timer = setTimeout(() => {
      setShowBack(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [activeCategory, currentCategory]);

  const openCategory = (id) => {
    setSelectedVideo(null);
    setActiveCategory(id);
  };

  const goBack = () => {
    if (selectedVideo !== null) {
      setSelectedVideo(null);
      return;
    }

    setActiveCategory(null);
    setShowBack(false);
  };

  return (
    <section className="projects-section" id="projects">

      {!activeCategory ? (
        <div className="creative-world">

          <div className="projects-heading">
            <span className="projects-small-title">
              EXPLORE MY WORK
            </span>

            <h2>
              MY PROJECTS
              <span>CREATIVE WORLD.</span>
            </h2>

            <div className="projects-heading-line"></div>

            <p>
              A collection of creativity, visuals and stories brought to life.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <button
                className="category-card"
                key={category.id}
                onClick={() => openCategory(category.id)}
                aria-label={`Open ${category.name}`}
              >
                <div className="category-image-wrap">
                  <img
                    src={category.image}
                    alt={category.name}
                  />
                </div>

                <span className="category-name">
                  {category.name}
                </span>
              </button>
            ))}
          </div>

        </div>
      ) : (

        <div className={`project-gallery gallery-${activeCategory}`}>

          <div className="gallery-heading">
            <span>
              MY PROJECTS / {currentCategory.name.toUpperCase()}
            </span>

            <h2>{currentCategory.name}</h2>
          </div>

          {showBack && (
            <button
              className="projects-back"
              onClick={goBack}
              aria-label="Go back"
            >
              <span>←</span>
            </button>
          )}

          {activeCategory === 'posters' ? (

            <div className="poster-gallery">
              {currentCategory.files.map((file, index) => (
                <div
                  className="poster-placeholder gallery-item"
                  key={file}
                  style={{ '--item-index': index }}
                >
                  <img
                    className="poster-image"
                    src={file}
                    alt={`Poster ${index + 1}`}
                  />
                </div>
              ))}
            </div>

          ) : (

            <div className="video-gallery">
              {currentCategory.files.map((file, index) => (
                <button
                  className="video-card gallery-item"
                  key={file}
                  style={{ '--item-index': index }}
                  onClick={() => setSelectedVideo(index)}
                  aria-label={`Play ${currentCategory.name} video ${index + 1}`}
                >
                  <div className="video-placeholder">

                    {activeCategory === 'audio' ? (
                      <div className="audio-preview">
                        <span className="video-play-icon">▶</span>
                        <span className="audio-label">AUDIO</span>
                      </div>
                    ) : (
                      <video
                        className="gallery-video-preview"
                        src={file}
                        muted
                        playsInline
                        loop
                        autoPlay
                        preload="metadata"
                      />
                    )}

                    {activeCategory !== 'audio' && (
                      <span className="video-play-icon">
                        ▶
                      </span>
                    )}

                  </div>
                </button>
              ))}
            </div>

          )}

          {selectedVideo !== null && activeCategory !== 'posters' && (
            <div
              className="video-player-overlay"
              onClick={() => setSelectedVideo(null)}
            >
              <button
                className="player-close"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video"
              >
                ×
              </button>

              <div
                className="video-player-placeholder actual-player"
                onClick={(event) => event.stopPropagation()}
              >

                {activeCategory === 'audio' ? (
                  <audio
                    key={currentCategory.files[selectedVideo]}
                    src={currentCategory.files[selectedVideo]}
                    controls
                    autoPlay
                  />
                ) : (
                  <video
                    key={currentCategory.files[selectedVideo]}
                    src={currentCategory.files[selectedVideo]}
                    controls
                    autoPlay
                    playsInline
                  />
                )}

              </div>
            </div>
          )}

        </div>
      )}

    </section>
  );
}

export default Projects;
