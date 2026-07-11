export default function Footer() {
  return (
    <footer>
      <div>
        <div className="footer-brand">Asadul Islam <span>Asad.</span></div>
        <div className="footer-copy">&copy; {new Date().getFullYear()} Md. Asadul Islam Asad &middot; Senior Software Engineer</div>
      </div>
      <div className="footer-links">
        <a href="#hero"        className="footer-link">Home</a>
        <a href="#experience"  className="footer-link">Experience</a>
        <a href="#projects"    className="footer-link">Projects</a>
        <a href="#contact"     className="footer-link">Contact</a>
      </div>
    </footer>
  )
}
