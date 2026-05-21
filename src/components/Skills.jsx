const SKILLS = [
  // Backend
  { icon:'☕', label:'Java / Core Java',       pct:95, iconBg:'rgba(255,140,0,0.15)',       iconColor:'#e07820', barColor:'#e07820' },
  { icon:'🌱', label:'Spring Boot & Framework', pct:93, iconBg:'rgba(26,158,117,0.15)',      iconColor:'var(--green)', barColor:'var(--green)' },
  { icon:'🔗', label:'Microservices & REST API',pct:92, iconBg:'rgba(90,79,207,0.15)',       iconColor:'var(--accent)', barColor:'var(--accent)' },
  { icon:'🗄', label:'SQL / PLSQL / RDBMS',    pct:90, iconBg:'rgba(71,160,255,0.15)',       iconColor:'#47a0ff', barColor:'#47a0ff' },
  // Frontend
  { icon:'R',  label:'ReactJS',                pct:82, iconBg:'rgba(90,79,207,0.15)',       iconColor:'var(--accent)', barColor:'var(--accent)' },
  { icon:'JS', label:'JavaScript / jQuery',    pct:85, iconBg:'rgba(192,120,32,0.15)',      iconColor:'var(--amber)', barColor:'var(--amber)' },
  // DevOps
  { icon:'🐳', label:'Docker / Kubernetes',    pct:83, iconBg:'rgba(71,160,255,0.15)',       iconColor:'#47a0ff', barColor:'#47a0ff' },
  { icon:'🔒', label:'Spring Security / OAuth2',pct:88, iconBg:'rgba(192,64,64,0.15)',      iconColor:'#c04040', barColor:'#c04040' },
  // DB
  { icon:'🍃', label:'MongoDB / NoSQL',        pct:78, iconBg:'rgba(26,158,117,0.15)',      iconColor:'var(--green)', barColor:'var(--green)' },
  { icon:'⚡', label:'Redis / Kafka',          pct:80, iconBg:'rgba(192,64,64,0.15)',       iconColor:'#c04040', barColor:'#c04040' },
  // Testing
  { icon:'🧪', label:'JUnit / Mockito / TDD',  pct:85, iconBg:'rgba(192,120,32,0.15)',      iconColor:'var(--amber)', barColor:'var(--amber)' },
  { icon:'☁', label:'Azure Cloud / DevOps',    pct:80, iconBg:'rgba(71,160,255,0.15)',       iconColor:'#47a0ff', barColor:'#47a0ff' },
]

export default function Skills() {
  return (
    <section id="skills">
      <span className="section-label">&#x25CB; Expertise</span>
      <h2 className="section-title">Skills &amp; technologies</h2>
      <p className="section-desc">6+ years of hands-on experience across full stack development, DevOps, and enterprise architecture.</p>
      <div className="skills-grid">
        {SKILLS.map(s => (
          <div className="skill-card" key={s.label}>
            <div className="skill-top">
              <span className="skill-name">
                <span className="skill-icon" style={{ background: s.iconBg, color: s.iconColor }}>{s.icon}</span>
                {s.label}
              </span>
              <span className="skill-pct" style={{ color: s.barColor }}>{s.pct}%</span>
            </div>
            <div className="pbar">
              <div className="pb" style={{ width: `${s.pct}%`, background: s.barColor }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
