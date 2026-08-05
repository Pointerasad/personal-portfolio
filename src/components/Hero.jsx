import profileImg from "../assets/profile_V2.png";
import profileCv from "../cv/Md_Asadul_Islam_Asad_CV.pdf";

const CalendarIcon = (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    );

const LayersIcon = (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );

const ShieldIcon = (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    );

function Hero() {
  return (
     <section id="hero" className="hero-section">
      <div className="hero-left">
        <div className="hero-available fade-up fade-up-1">
          <span className="hero-available-dot"></span>
          Available for freelance & full-time work
        </div>

        <h1 className="hero-name fade-up fade-up-2">
          Md. Asadul <span className="accent">Islam Asad</span>
        </h1>

        <div className="hero-eyebrow fade-up fade-up-2">
          Senior Software Engineer
        </div>

        <div className="hero-role fade-up fade-up-3">
          Java · Spring Boot · Microservices · ReactJS · DevOps · Data Engineering
        </div>

        <p className="hero-desc fade-up fade-up-3">
          Results-driven Senior Software Engineer with 7+ years of experience in designing
          and delivering scalable, secure, and high-performance enterprise applications.
          Skilled in Java, Spring Boot, Microservices Architecture, DevOps, and Data
          Engineering, within distributed systems, RESTful APIs, cloud deployment, and
          performance optimization.
        </p>

        <div className="hero-btns fade-up fade-up-4">
          <a href="#projects" className="btn btn-primary">
            <span>→</span> View projects
          </a>

          <a href="#contact" className="btn btn-outline">
            <span>✉</span> Get In Touch
          </a>
           <a href={profileCv} className="btn btn-download" target="_blank" download="Md_Asadul_islam_CV.pdf"
           style={{color: "#5a4fcf" }}
           >
            <span>↓</span> Download CV
            
          </a>
        </div>

        <div className="hero-socials fade-up fade-up-5">
          <a
            href="https://linkedin.com/in/md-asadul-islam-asad"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            aria-label="LinkedIn"
          >
            in
          </a>

          <a
            href="mailto:asadoraclebd7@gmail.com"
            className="social-btn"
            aria-label="Email"
          >
            ✉
          </a>

          <a
            href="tel:+8801404866793"
            className="social-btn"
            aria-label="Phone"
          >
            ☎
          </a>
        </div>
      </div>

      <div className="hero-right fade-up fade-up-2">
        <div className="hero-avatar-wrap">
          <div className="hero-glow"></div>

          <div className="hero-avatar hero-avatar-photo">
            <img src={profileImg} alt="Md. Asadul Islam Asad" />
          </div>

          <div className="hero-stats-row">
            <div className="hero-stat">
              <div className="hero-stat-icon">{CalendarIcon}</div>
              <div className="hero-stat-n">7+</div>
              <div className="hero-stat-l">Years exp.</div>
            </div>

            <div className="hero-stat">
              <div className="hero-stat-icon">{LayersIcon}</div>
              <div className="hero-stat-n">20+</div>
              <div className="hero-stat-l">Microservices</div>
            </div>

            <div className="hero-stat">
              <div className="hero-stat-icon">{ShieldIcon}</div>
              <div className="hero-stat-n">80%+</div>
              <div className="hero-stat-l">Test coverage</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero