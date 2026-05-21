const SERVICES = [
  {
    icon: '🌱',
    iconStyle: { background:'rgba(26,158,117,0.12)', color:'var(--green)' },
    name: 'Backend & API Development',
    desc: 'Scalable REST APIs and microservices using Java, Spring Boot, Spring Batch, JPA, Hibernate. Database design and optimization with SQL/PLSQL, MySQL, Oracle, PostgreSQL.',
  },
  {
    icon: '🔗',
    iconStyle: { background:'rgba(90,79,207,0.12)', color:'var(--accent)' },
    name: 'Microservices Architecture',
    desc: 'Design and deploy distributed microservices with Docker, Kubernetes, CI/CD pipelines, Redis caching, and Kafka messaging. Azure Cloud and DevOps integration.',
  },
  {
    icon: '🖥️',
    iconStyle: { background:'rgba(71,160,255,0.12)', color:'#47a0ff' },
    name: 'Frontend Development',
    desc: 'Responsive, user-friendly interfaces with ReactJS, HTML5, CSS3, JavaScript, jQuery, and Thymeleaf. Full-stack MERN development and JSP/Servlet applications.',
  },
  {
    icon: '🔒',
    iconStyle: { background:'rgba(192,64,64,0.12)', color:'#c04040' },
    name: 'Security & Authentication',
    desc: 'Robust security implementation using Spring Security, OAuth 2, JWT, and Microsoft Azure Cloud protocols. Authentication, authorization, and data protection.',
  },
  {
    icon: '📊',
    iconStyle: { background:'rgba(192,120,32,0.12)', color:'var(--amber)' },
    name: 'Reporting & Analytics',
    desc: 'Custom reporting solutions with Jasper Reports, iText PDF, and PowerBI. Actionable business insights dashboards and automated report generation.',
  },
  {
    icon: '🗄',
    iconStyle: { background:'rgba(71,160,255,0.12)', color:'#47a0ff' },
    name: 'Database Design & Migration',
    desc: 'RDBMS design, SQL/PLSQL optimization, stored procedures, and complex queries. Data migration, NoSQL (MongoDB), and performance tuning for high-traffic systems.',
  },
]

export default function Services() {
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
