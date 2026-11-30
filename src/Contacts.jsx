
import './Contacts.css';

function Contacts() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-glow contact-glow-one"></div>
      <div className="contact-glow contact-glow-two"></div>

      <div className="contact-content">

        <div className="contact-heading">
          <span className="contact-eyebrow">
            LET'S CONNECT
          </span>

          <h1>
            <span>CON</span>
            <span className="contact-purple">TACT</span>
          </h1>

          <p>LET'S TALK – CONNECT WITH ME</p>
        </div>

        <div className="contact-cards">

          {/* EMAIL */}
          <a
            href="mailto:dhanyakishork@gmail.com"
            className="contact-card"
            aria-label="Send Email"
          >
            <div className="contact-icon">
              <svg viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
            </div>
            <h3>EMAIL</h3>
          </a>

          {/* PHONE */}
          <a
            href="tel:+916238701943"
            className="contact-card"
            aria-label="Call Phone"
          >
            <div className="contact-icon">
              <svg viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2
                19.79 19.79 0 0 1-8.63-3.07
                19.5 19.5 0 0 1-6-6
                19.79 19.79 0 0 1-3.07-8.67
                A2 2 0 0 1 4.11 2h3
                a2 2 0 0 1 2 1.72
                c.12.96.36 1.9.72 2.79
                a2 2 0 0 1-.45 2.11L8.11 9.89
                a16 16 0 0 0 6 6l1.27-1.27
                a2 2 0 0 1 2.11-.45
                c.89.36 1.83.6 2.79.72
                A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <h3>PHONE</h3>
          </a>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/916238701943"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            aria-label="Open WhatsApp"
          >
            <div className="contact-icon">
              <svg viewBox="0 0 24 24">
                <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4
                L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
                <path d="M8.5 8.5c.3 2.6 2.4 4.7 5 5
                l1-1 2 1c-.2 1.2-1.1 2-2.3 2
                -3.6-.5-6.3-3.2-6.8-6.8
                0-1.2.8-2.1 2-2.3l1 2-1 1.1" />
              </svg>
            </div>
            <h3>WHATSAPP</h3>
          </a>

          {/* INSTAGRAM */}
          <a
            href="https://www.instagram.com/dh_ny.__/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            aria-label="Open Instagram"
          >
            <div className="contact-icon">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" />
              </svg>
            </div>
            <h3>INSTAGRAM</h3>
          </a>

        </div>

        <div className="contact-bottom">
          <span></span>
          <p>CONNECT WITH ME</p>
          <span></span>
        </div>

      </div>
    </section>
  );
}

export default Contacts;
