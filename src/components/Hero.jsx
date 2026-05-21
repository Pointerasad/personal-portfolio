export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-left">
        <div className="hero-available fade-up fade-up-1">
          <span className="hero-available-dot"></span>
          Available for freelance & full-time work
        </div>
        <div className="hero-eyebrow fade-up fade-up-1">Senior Software Engineer</div>
        <h1 className="hero-name fade-up fade-up-2">
          Asadul <span className="accent">Islam Asad</span>
        </h1>
        <div className="hero-role fade-up fade-up-3">Java · Spring Boot · Microservices · ReactJS · DevOps</div>
        <p className="hero-desc fade-up fade-up-3">
          Accomplished Senior Software Engineer with 6+ years of experience designing, developing,
          and deploying scalable, secure, and high-performance applications. Proven expertise in
          Java, Spring Boot, microservices architecture, and DevOps practices.
        </p>
        <div className="hero-btns fade-up fade-up-4">
          <a href="#projects" className="btn btn-primary">&#x2794; View projects</a>
          <a href="#contact"  className="btn btn-outline">&#x2709; Contact me</a>
        </div>
        <div className="hero-socials fade-up fade-up-5">
          <a href="https://linkedin.com/in/md-asadul-islam-asad" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">in</a>
          <a href="mailto:asadoraclebd7@gmail.com" className="social-btn" aria-label="Email">@</a>
          <a href="tel:+8801404866793" className="social-btn" aria-label="Phone">&#x260F;</a>
        </div>
      </div>
      <div className="hero-right fade-up fade-up-2">
        <div className="hero-avatar-wrap">
          <div className="hero-avatar hero-avatar-photo">
            <img src="/assets/profile.jpg" alt="Md. Asadul Islam Asad" />
          </div>
          <div className="hero-stats-row">
            <div className="hero-stat">
              <div className="hero-stat-n">6+</div>
              <div className="hero-stat-l">Years exp.</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-n">20+</div>
              <div className="hero-stat-l">Microservices</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-n">80%</div>
              <div className="hero-stat-l">Test coverage</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
