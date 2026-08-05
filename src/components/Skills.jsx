const SKILLS = [
  // Backend
  {
    icon: '☕',
    label: 'Java / Core Java',
    pct: 90,
    iconBg: 'rgba(244, 114, 22, 0.15)',
    iconColor: '#f97316',
    barColor: 'linear-gradient(90deg, #f97316, #fb923c)'
  },
  {
    icon: '🌱',
    label: 'Spring Boot & Framework',
    pct: 83,
    iconBg: 'rgba(34, 197, 94, 0.15)',
    iconColor: '#22c55e',
    barColor: 'linear-gradient(90deg, #16a34a, #4ade80)'
  },
  {
    icon: '🔗',
    label: 'Microservices & REST API',
    pct: 82,
    iconBg: 'rgba(99, 102, 241, 0.15)',
    iconColor: '#6366f1',
    barColor: 'linear-gradient(90deg, #4f46e5, #818cf8)'
  },
  {
    icon: '🗄',
    label: 'SQL / PL-SQL / RDBMS',
    pct: 85,
    iconBg: 'rgba(14, 165, 233, 0.15)',
    iconColor: '#0ea5e9',
    barColor: 'linear-gradient(90deg, #0284c7, #38bdf8)'
  },

  // Frontend
  {
    icon: '⚛️',
    label: 'ReactJS / NextJS',
    pct: 75,
    iconBg: 'rgba(6, 182, 212, 0.15)',
    iconColor: '#06b6d4',
    barColor: 'linear-gradient(90deg, #0891b2, #67e8f9)'
  },
  {
    icon: 'JS',
    label: 'JavaScript / jQuery / Angular',
    pct: 85,
    iconBg: 'rgba(234, 179, 8, 0.18)',
    iconColor: '#eab308',
    barColor: 'linear-gradient(90deg, #ca8a04, #fde047)'
  },

  // DevOps & Security
  {
    icon: '🐳',
    label: 'Docker / Kubernetes',
    pct: 80,
    iconBg: 'rgba(59, 130, 246, 0.15)',
    iconColor: '#3b82f6',
    barColor: 'linear-gradient(90deg, #2563eb, #60a5fa)'
  },
  {
    icon: '🔒',
    label: 'Spring Security /Authentication /Authorization/ OAuth2',
    pct: 85,
    iconBg: 'rgba(239, 68, 68, 0.15)',
    iconColor: '#ef4444',
    barColor: 'linear-gradient(90deg, #dc2626, #f87171)'
  },

  // Database & Messaging
  {
    icon: '🍃',
    label: 'MongoDB / NoSQL',
    pct: 85,
    iconBg: 'rgba(20, 184, 166, 0.15)',
    iconColor: '#14b8a6',
    barColor: 'linear-gradient(90deg, #0f766e, #2dd4bf)'
  },
  {
    icon: '⚡',
    label: 'Redis / Kafka',
    pct: 80,
    iconBg: 'rgba(168, 85, 247, 0.15)',
    iconColor: '#a855f7',
    barColor: 'linear-gradient(90deg, #9333ea, #c084fc)'
  },

  // Testing & Cloud
  {
    icon: '🧪',
    label: 'JUnit / Mockito / TDD',
    pct: 85,
    iconBg: 'rgba(236, 72, 153, 0.15)',
    iconColor: '#ec4899',
    barColor: 'linear-gradient(90deg, #db2777, #f9a8d4)'
  },
  {
    icon: '☁️',
    label: 'Azure Board (Agile methodology) / Cloud / DevOps',
    pct: 75,
    iconBg: 'rgba(37, 99, 235, 0.15)',
    iconColor: '#2563eb',
    barColor: 'linear-gradient(90deg, #1d4ed8, #93c5fd)'
  },

  // Data
  {
    icon: '📊',
    label: 'Data Engineering / Spark / BigQuery /DBT',
    pct: 70,
    iconBg: 'rgba(245, 158, 11, 0.15)',
    iconColor: '#f59e0b',
    barColor: 'linear-gradient(90deg, #d97706, #fbbf24)'
  },
  {
    icon: '📈',
    label: 'Data Visualization / Analytics / Power BI / Jasper',
    pct: 70,
    iconBg: 'rgba(132, 204, 22, 0.15)',
    iconColor: '#84cc16',
    barColor: 'linear-gradient(90deg, #65a30d, #bef264)'
  }
];

export default function Skills() {
  return (
    <section id="skills">
      <span className="section-label">&#x25CB; Expertise</span>
      <h2 className="section-title">Skills &amp; technologies</h2>
      <p className="section-desc">7+ years of hands-on experience across full stack development, DevOps, and enterprise architecture.</p>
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
