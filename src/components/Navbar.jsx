import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#" className="logo">
          <div className="logo-icon" style={{ width: '32px', height: '32px', backgroundColor: 'var(--accent-coral)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'white', fontSize: '18px' }}>O</span>
          </div>
          <div className="logo-text">Outvision <span>Solutions</span></div>
        </a>

        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <ul className={`nav-links ${mobileMenuOpen ? 'mobile-active' : ''}`}>
          <li><a href="#home" className="nav-link active" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
          <li><a href="#services" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Services</a></li>
          <li><a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About</a></li>
          <li><a href="#clients" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Clients</a></li>
          <li><a href="#contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
        </ul>

        <div className={`nav-right ${mobileMenuOpen ? 'mobile-active' : ''}`}>
          <div className="nav-phone">
            9939370801 | 6201975775
          </div>
          <a href="#contact" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>
            Get In Touch
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
