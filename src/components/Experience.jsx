const EXP = [
  {
    title:   'Senior Software Engineer',
    company: 'ADN DigiNet Limited (MetLife Bangladesh)',
    date:    'Nov 2023 – Present',
    current: true,
    bullets: [
      'Develop and maintain back-end APIs & RESTful services using Spring Framework, Spring Boot, Spring Batch, AOP, Actuator, and JPA.',
      'Design and implement microservices architecture, integrating seamlessly with ReactJS front-end.',
      'Ensure system security with Spring Security, OAuth 2, and Microsoft Azure Cloud protocols.',
      'Apply DevOps practices including Docker, CI/CD pipelines, and Kubernetes for efficient deployments.',
      'Implemented Redis caching, reducing database load and boosting data retrieval speeds by 40%.',
      'Increased code reliability and test coverage by 80% through TDD and automated testing frameworks.',
      'Led the development & deployment of 5+ microservices & enterprise applications.',
    ],
  },
  {
    title:   'Software Engineer',
    company: 'Synesis IT Ltd',
    date:    'Nov 2019 – Sep 2023',
    current: false,
    bullets: [
      'Built & maintained back-end systems with Core Java, Spring Boot, JPA, Hibernate, & RESTful APIs using Redis & Kafka.',
      'Developed front-end interfaces using HTML, CSS, JavaScript, jQuery, Ajax, & Thymeleaf.',
      'Implemented system security via Spring Security (Authentication & Authorization) and OAuth 2.',
      'Managed SQL/PLSQL database design, development, deployment, and configuration on Windows and Linux.',
      'Delivered scalable, high-performance applications improving user experience and system efficiency.',
    ],
  },
  {
    title:   'Software Engineer',
    company: 'PT. Trimagnus Prima Dharma',
    date:    'Jun 2018 – Jun 2019',
    current: false,
    bullets: [
      'Developed front-end applications for Telkom CRM using HTML5, CSS3, JavaScript, jQuery, Ajax, and Thymeleaf.',
      'Built back-end systems with Spring Boot, Hibernate, JPA, and RESTful APIs supporting CRM workflows.',
      'Implemented security via Spring Security and OAuth 2.',
      'Managed data migration and SQL-based database development for Telkom CRM.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <span className="section-label">&#x25CB; Career</span>
      <h2 className="section-title">Experience</h2>
      <p className="section-desc">6+ years of progressive experience across enterprise software, CRM systems, and microservices architecture.</p>
      <div className="exp-timeline">
        {EXP.map(e => (
          <div className={`exp-card${e.current ? '' : ' past'}`} key={e.company}>
            <div className="exp-header">
              <div className="exp-title">{e.title}</div>
              <span className={`exp-badge${e.current ? '' : ' past'}`}>
                {e.current ? '● Current' : 'Past'}
              </span>
            </div>
            <div className={`exp-company${e.current ? '' : ' past-co'}`}>&#x1F3E2; {e.company}</div>
            <div className="exp-date">&#x1F4C5; {e.date}</div>
            <ul className="exp-bullets">
              {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
