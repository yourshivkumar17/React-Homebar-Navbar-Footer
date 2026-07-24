function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="footer" id="contact">
      <div className="footer__container">
        <div className="footer__inner">
          <div className="footer__brand">
            <div className="footer__brand-header">
              <span className="footer__mark">◐</span>
              <h3>Studio Loop</h3>
            </div>
            <p className="footer__tag">Print, brand and packaging studio.</p>
            <p className="footer__description">A three-person practice working across branding, letterpress, and small-batch packaging.</p>
          </div>

          <div className="footer__col">
            <h4>Explore</h4>
            <ul className="footer__links">
              <li><a href="#work">Our Work</a></li>
              <li><a href="#studio">About Studio</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#top">Back to top</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Get in Touch</h4>
            <ul className="footer__links">
              <li>
                <a href="mailto:hello@studioloop.example">
                  hello@studioloop.example
                </a>
              </li>
              <li>
                <a href="tel:+910000000000">+91 00000 00000</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Follow Us</h4>
            <ul className="footer__links">
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#twitter">Twitter</a></li>
              <li><a href="#linkedin">LinkedIn</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <span className="footer__copyright">© {currentYear} Studio Loop. All rights reserved.</span>
          <span className="footer__credit">Made with <span className="footer__heart">❤</span> and React</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
