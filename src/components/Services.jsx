const SERVICES = [
  {
    icon: '🌱',
    iconStyle: { background:'rgba(26,158,117,0.12)', color:'var(--green)' },
    name: 'Backend & API Development',
    desc: 'Scalable backend systems and RESTful API development using Java Spring Boot, Microservices Architecture and Node.js, Express.js with secure API design, database design & architecture and optimization with NOSQL, SQL and Redis caching. Experienced in performance optimization, API security, and building high-performance distributed applications.',
  },
  {
    icon: '🔗',
    iconStyle: { background:'rgba(90,79,207,0.12)', color:'var(--accent)' },
    name: 'Microservices Architecture',
    desc: 'Design and deploy distributed microservices with Docker, Kubernetes, CI/CD pipelines, Redis caching & Kafka messaging and server management. Azure Cloud and DevOps integration.',
  },
  {
    icon: '🖥️',
    iconStyle: { background:'rgba(71,160,255,0.12)', color:'#47a0ff' },
    name: 'Frontend Development',
    desc: 'Modern responsive web applications using React.js, Next.js, JavaScript, TypeScript, HTML5, CSS3 jquery, Thymleaf and Servlet/JSP. Building clean UI/UX with Tailwind CSS, Redux Toolkit, REST API integration, performance optimization, and fully responsive cross-platform interfaces.',
  },
  {
    icon: '🔒',
    iconStyle: { background:'rgba(192,64,64,0.12)', color:'#c04040' },
    name: 'Security & Authentication',
    desc: 'Robust security implementation using Spring Security, OAuth 2, JWT, and Microsoft Azure Cloud protocols. Expertise Authentication, authorization, and data protection.',
  },
  {
    icon: '📈',
    iconStyle: { background:'rgba(192,120,32,0.12)', color:'var(--amber)' },
    name: 'Reporting & Data Analytics',
    desc: 'Custom reporting solutions with Jasper Reports, iText PDF, and PowerBI & Data visualization. Actionable business insights dashboards and automated report generation.',
  },
  {
    icon: '📊',
    iconStyle: { background:'rgba(71,160,255,0.12)', color:'#47a0ff' },
    name: 'Data Engineering',
    desc: 'Data Engineering solutions using SQL, Python, Pandas, Apache Spark, Airflow, ETL pipelines, RedShift, Snowflake, BigQuery, and dbt. Experienced in data processing, transformation, warehousing, workflow automation, and building scalable data pipelines for analytics and business intelligence.',
  },
]

function Services() {
  return (
    <section id="services">
      <span className="section-label">&#x25CB; Offerings</span>
      <h2 className="section-title">Services</h2>
      <p className="section-desc">Enterprise-grade software solutions across the full stack — from architecture to deployment.</p>
      <div className="services-grid" style={{ gridTemplateColumns:'repeat(3,1fr)' }}>
        {SERVICES.map(s => (
          <div className="service-card" key={s.name}>
            <div className="service-icon" style={s.iconStyle}>{s.icon}</div>
            <div className="service-name">{s.name}</div>
            <div className="service-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}


export default Services