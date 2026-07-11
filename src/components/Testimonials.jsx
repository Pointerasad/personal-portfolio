const ACHIEVEMENTS = [
  { icon:'⚡', color:'rgba(192,64,64,0.15)',   textColor:'#c04040', title:'40% Faster DB Retrieval',   desc:'Implemented Redis caching, reducing database load and boosting data retrieval speeds by 40% at MetLife Bangladesh.' },
  { icon:'🧪', color:'rgba(26,158,117,0.15)',  textColor:'var(--green)', title:'80% Test Coverage',    desc:'Increased code reliability and test coverage by 80% through TDD and automated testing frameworks using JUnit & Mockito.' },
  { icon:'🧩', color:'rgba(90,79,207,0.15)',   textColor:'var(--accent)', title:'20+ Microservices Deployed', desc:'Led the development & deployment of 20+ microservices and enterprise applications, enhancing scalability and reliability.' },
  { icon:'🔒', color:'rgba(71,160,255,0.15)',  textColor:'#47a0ff', title:'Enterprise Security',        desc:'Implemented Spring Security, OAuth 2, and Azure Cloud protocols across MetLife Bangladesh applications, safeguarding sensitive data.' },
  { icon:'📊', color:'rgba(192,120,32,0.15)',  textColor:'var(--amber)', title:'Reporting & Data Analytics',      desc:'Delivered custom reporting solutions with Jasper Reports, iText PDF, PowerBI, Data visualization providing actionable business insights.' },
  { icon:'🚀', color:'rgba(26,158,117,0.15)',  textColor:'var(--green)', title:'Application Optimization',   desc:'Optimized enterprise applications by improving API response times, database queries, caching strategies, and frontend performance. Reduced system latency and enhanced scalability, resulting in faster, more reliable user experiences across high-traffic applications.' },
]

function Testimonials() {
  return (
    <section id="achievements">
      <span className="section-label">&#x25CB; Impact</span>
      <h2 className="section-title">Key achievements</h2>
      <p className="section-desc">Measurable results and impact delivered across enterprise projects and organizations.</p>
      <div className="testi-grid">
        {ACHIEVEMENTS.map(a => (
          <div className="testi-card" key={a.title}>
            <div style={{ fontSize:'28px', marginBottom:'12px' }}>{a.icon}</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'16px', fontWeight:'700', color: a.textColor, marginBottom:'10px' }}>
              {a.title}
            </div>
            <p className="testi-text" style={{ fontStyle:'normal' }}>{a.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials