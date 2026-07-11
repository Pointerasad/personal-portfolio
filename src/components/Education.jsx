const CERTS = [
  { icon:'📊', color:'rgba(71,160,255,0.15)', textColor:'#47a0ff', name:'Data Engineering', detail:'SQL, Python, Pandas, RedShift, Snowflake, ETL, Apache Spark, Airflow, BigQuery, dbt', year:'Current' },
  { icon:'🌐', color:'rgba(90,79,207,0.15)',  textColor:'var(--accent)', name:'Full Stack Web Development', detail:'MERN development on NodeJS, ExpressJS, ReactJS, NextJS, MongoDB', year:'Recent' },
  { icon:'🏗', color:'rgba(26,158,117,0.15)', textColor:'var(--green)', name:'System Design', detail:'Practically Designing scalable, reliable, and efficient software systems. Learned core concepts such as system architecture, database design, API design, scalability, load balancing, caching, and performance optimization. - Interactive Cares, Dhaka', year:'2025' },
  { icon:'📐', color:'rgba(90,79,207,0.15)',  textColor:'var(--accent)', name:'SOLID Principles: Software Architecture & Design', detail:'Udemy', year:'2025' },
  { icon:'🐳', color:'rgba(71,160,255,0.15)', textColor:'#47a0ff', name:'DevOps Training', detail:'GIT, Docker, Kubernetes, CI/CD, Jenkins, Kibana — Page Cloud Academy', year:'2024' },
  { icon:'🧪', color:'rgba(192,120,32,0.15)', textColor:'var(--amber)', name:'OOP, SOLID, Code Quality & Unit Testing', detail:'BITM & PencilBox, Dhaka', year:'2024' },
  { icon:'☕', color:'rgba(255,140,0,0.15)',   textColor:'#e07820', name:'Java (Basic & Intermediate)', detail:'HackerRank', year:'2023' },
  { icon:'🗄', color:'rgba(71,160,255,0.15)', textColor:'#47a0ff', name:'SQL (Basic & Intermediate)', detail:'HackerRank', year:'2023' },
  { icon:'📱', color:'rgba(26,158,117,0.15)', textColor:'var(--green)', name:'Professional Android App Development', detail:'BITM & PencilBox Training Centre, Dhaka', year:'2020' },
]

export default function Education() {
  return (
    <section id="about">
      <span className="section-label">&#x25CB; Academic</span>
      <h2 className="section-title">Education &amp; Certifications</h2>
      <p className="section-desc">Solid academic foundation backed by continuous professional development.</p>

      {/* Degree */}
      <div className="edu-card" style={{ marginBottom: '32px' }}>
        <div className="edu-icon">&#x1F393;</div>
        <div>
          <div className="edu-title">B.Sc. in Computer Science &amp; Engineering</div>
          <div className="edu-school">&#x1F3E2; Gono Bishwabidyalay, Bangladesh</div>
          <div className="edu-date">CGPA: 3.76 / 4.0</div>
          <div className="edu-desc">Strong foundation in algorithms, data structures, software engineering, and distributed systems.</div>
        </div>
      </div>

      {/*Professional cert */}
      <div className="edu-card" style={{ marginBottom: '40px' }}>
        <div className="edu-icon" style={{ background:'rgba(255,140,0,0.12)', borderColor:'rgba(255,140,0,0.25)', color:'#e07820' }}>&#x1F3C6;</div>
        <div>
          <div className="edu-title">Certified Java Programmer (SCJP)</div>
          <div className="edu-school">&#x1F3E2; IBCX Primax Software Ltd, Dhaka, Bangladesh</div>
          <div className="edu-date">&#x1F4C5; Nov 2016 – Jan 2017</div>
          <div className="edu-desc">Industry-recognized Java certification demonstrating core programming proficiency.</div>
        </div>
      </div>

      {/* Training & certs grid */}
      <h3 style={{ fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:'600', color:'var(--text)', marginBottom:'20px' }}>
        Training &amp; Courses
      </h3>
      <div className="certs-grid">
        {CERTS.map(c => (
          <div className="cert-card" key={c.name}>
            <div className="cert-icon" style={{ background: c.color, color: c.textColor }}>{c.icon}</div>
            <div className="cert-year">{c.year}</div>
            <div className="cert-name">{c.name}</div>
            <div className="cert-detail">{c.detail}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
