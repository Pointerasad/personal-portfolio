import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTopProjects } from '../store'

const STATIC = [
  {
    id: 1, emoji:'📱', bg:'rgba(90,79,207,0.1)',
    name: 'App One by MetLife Bangladesh',
    desc: 'Enterprise mobile & web application for MetLife Bangladesh customers. Built with Spring Boot microservices, ReactJS front-end, and secured with OAuth 2 and Azure Cloud.',
    tags: ['Spring Boot','ReactJS','Microservices','Azure','OAuth2'],
    live: 'https://play.google.com/store/apps/details?id=com.metlife.business.bangladesh.health360&hl=en',
  },
  {
    id: 2, emoji:'🌐', bg:'rgba(71,160,255,0.1)',
    name: 'E-Customer Service by MetLife',
    desc: 'Digital customer service portal for MetLife Bangladesh enabling policy management, claims, and service requests. Developed with Spring Boot APIs and ReactJS.',
    tags: ['Spring Boot','REST API','ReactJS','Spring Security','JPA'],
    live: 'https://ecustomerservices.metlife.com.bd',
  },
  {
    id: 3, emoji:'🔓', bg:'rgba(26,158,117,0.1)',
    name: 'E-Bima Public Portal',
    desc: 'Public insurance portal for E-Bima platform. Full stack solution using Spring Boot back-end, Thymeleaf templating, and SQL/PLSQL database optimizations.',
    tags: ['Spring Boot','Thymeleaf','SQL/PLSQL','Jasper Reports'],
    live: 'http://ebima.gov.bd/',
  },
  {
    id: 4, emoji:'🏢', bg:'rgba(192,120,32,0.1)',
    name: 'E-Insurance Internal Portal',
    desc: 'Internal insurance management portal with advanced reporting using Jasper Reports and iText PDF. Secured with Spring Security and OAuth 2 protocols.',
    tags: ['Spring Boot','Spring Security','Jasper Reports','iText PDF','Docker'],
    live: 'http://einsurance.gov.bd/',
  },
  {
    id: 5, emoji:'📞', bg:'rgba(192,64,64,0.1)',
    name: 'Telkom CRM System',
    desc: 'CRM system for Telkom (Indonesia) built with Spring Boot, Hibernate JPA, and front-end using HTML5, CSS3, JavaScript, jQuery, and Thymeleaf. Included full data migration.',
    tags: ['Spring Boot','Hibernate','jQuery','Thymeleaf','Oracle DB'],
    live: '#',
  },
  {
    id: 6, emoji:'⚡', bg:'rgba(90,79,207,0.1)',
    name: 'Microservices Platform',
    desc: 'Designed and deployed 5+ microservices with Docker and Kubernetes. Integrated Redis caching achieving 40% reduction in database load and improved retrieval speeds.',
    tags: ['Microservices','Docker','Kubernetes','Redis','Kafka','CI/CD'],
    live: '#',
  },
]

function ProjectCard({ project, isStatic }) {
  if (isStatic) {
    return (
      <div className="project-card">
        <div className="project-thumb" style={{ background: project.bg }}>{project.emoji}</div>
        <div className="project-body">
          <div className="project-name">{project.name}</div>
          <div className="project-desc">{project.desc}</div>
          <div className="project-tags">{project.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
          <div className="project-links">
            {project.live && project.live !== '#' && (
              <a href={project.live} target="_blank" rel="noreferrer" className="plink plink-live">&#x21D7; Live</a>
            )}
            <span className="plink plink-code" style={{ cursor:'default' }}>Enterprise project</span>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="project-card">
      <div className="project-thumb" style={{ background:'rgba(90,79,207,0.1)' }}>
        {project.image
          ? <img src={project.image} alt={project.title} style={{width:'100%',height:'100%',objectFit:'cover'}} />
          : '💻'}
      </div>
      <div className="project-body">
        <div className="project-name">{project.title}</div>
        <div className="project-desc">{project.short_desc}</div>
        <div className="project-tags">{project.tech_stack?.slice(0,4).map(t => <span key={t} className="tag">{t}</span>)}</div>
        <div className="project-links">
          {project.live_url   && <a href={project.live_url}   target="_blank" rel="noreferrer" className="plink plink-live">&#x21D7; Live</a>}
          {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer" className="plink plink-code">&#x2665; Code</a>}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const dispatch = useDispatch()
  const { top, loading } = useSelector(s => s.projects)

  useEffect(() => { dispatch(fetchTopProjects()) }, [dispatch])

  const useAPI = top && top.length > 0
  const items  = useAPI ? top : STATIC

  return (
    <section id="projects">
      <span className="section-label">&#x25CB; Portfolio</span>
      <h2 className="section-title">Projects</h2>
      <p className="section-desc">Enterprise applications and systems built across MetLife Bangladesh, Synesis IT, and Telkom CRM.</p>
      {loading ? (
        <div className="loader-wrap"><div className="spinner"></div></div>
      ) : (
        <div className="projects-grid">
          {items.map((p, i) => (
            <ProjectCard key={p._id || p.id || i} project={p} isStatic={!useAPI} />
          ))}
        </div>
      )}
    </section>
  )
}
