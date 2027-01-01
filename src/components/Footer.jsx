function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-signoff">Built by Amal</p>
          <p className="footer-sub">
            Notebook portfolio • Built with React &amp; Vite
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
        </nav>

        <div className="footer-socials">
          <a
            href="https://github.com/amalfareed61-spec"
            target="_blank"
            rel="noreferrer"
            className="footer-pill"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="footer-pill"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {year} Amal. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;