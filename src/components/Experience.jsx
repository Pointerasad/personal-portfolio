const EXP = [
  {
    title:   'Senior Software Engineer',
    company: 'ADN DigiNet Limited (MetLife Bangladesh)',
    date:    'Nov 2023 – Present',
    current: true,
    bullets: [
      'Drove full-stack delivery for a customer-facing insurance web and mobile platform, designing and implementing back-end APIs and microservices'+ 
      'with Spring Boot, Spring Batch, AOP, and JPA, developing the ReactJS front-end, and securing the stack via Spring Security, OAuth 2, and Azure Cloud.',
      'Cut data retrieval latency by 40% through Redis caching across core services and leveraged Kafka for event-driven messaging and notifications.',
      'Raised test coverage to 80% using TDD and automated testing (JUnit, Mockito), improving release reliability.',
      'Led development and deployment of 20+ production microservices and streamlined releases with Docker, Kubernetes, and Azure DevOps CI/CD'+ 
      'pipelines.',
      'Optimized SQL/PL-SQL database design and query performance (80%+ improvement) and produced Jasper/iText/Power BI reports powering'+ 
      'business decision-making.'
    ],
  },
  {
    title:   'Software Engineer',
    company: 'Synesis IT Ltd',
    date:    'Nov 2019 – Sep 2023',
    current: false,
    bullets: [
      'Built back-end services in Core Java, Spring Boot, JPA, and Hibernate with in-memory caching to reduce response times, and delivered responsive'+ 
      'front-ends in HTML, CSS, JavaScript, jQuery, Ajax, and Thymeleaf for 2K+ end users.',
      'Directed end-to-end development of 6 modules, including authentication and authorization via Spring Security.',
      'Integrated SMS services supporting both masking and non-masking delivery, handling 30–40K messages/month.',
      'Launched a customer-facing public portal for customer service within a 3-week timeline to meet client requirements.',
      'Managed relational database design, deployment, and configuration across 4 Windows and Linux servers for application services and Oracle'+ 
      'databases.',
    ],
  },
  {
    title:   'Software Engineer',
    company: 'PT. Trimagnus Prima Dharma',
    date:    'Jun 2018 – Jun 2019',
    current: false,
    bullets: [
      'Enterprise Data Migration: Orchestrated the transfer of millions of records from legacy systems to Oracle Siebel CRM, achieving 100% data integrity' 
       +'with zero data loss',
      'Architected scalable data structures and executed 60+ complex export/import workflows using Siebels Enterprise Integration Manager (EIM)',
      'PL/SQL Development & Automation: Engineered 10+ advanced PL/SQL scripts for data transformation and automated recurring tasks via shell'+
       'scripting and cron jobs, reducing manual processing time by 70%',
      'Implemented data cleansing, deduplication, and validation frameworks, lifting data accuracy by 10–20% across enterprise systems.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <span className="section-label">&#x25CB; Career</span>
      <h2 className="section-title">Experience</h2>
      <p className="section-desc">7+ years of progressive experience across enterprise software, CRM systems, and microservices architecture.</p>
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
