import { MapPin, Phone, Mail } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1 */}
          <div className="footer-col">
            <div className="logo" style={{ marginBottom: '16px' }}>
              <div className="logo-icon" style={{ width: '24px', height: '24px', backgroundColor: 'var(--accent-coral)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '8px' }}>
                <span style={{ color: 'white', fontSize: '14px' }}>O</span>
              </div>
              <div className="logo-text" style={{ fontSize: '20px' }}>Outvision <span>Solutions</span></div>
            </div>
            <p style={{ fontSize: '14px', marginBottom: '24px' }}>
              Boost your Business, Digitally with us!! A full-service digital marketing agency since 2018.
            </p>
            <div className="social-icons">
              <a href="#" className="social-icon"><FaFacebook size={18} /></a>
              <a href="#" className="social-icon"><FaInstagram size={18} /></a>
              <a href="#" className="social-icon"><FaTwitter size={18} /></a>
              <a href="#" className="social-icon"><FaLinkedin size={18} /></a>
            </div>
          </div>
          
          {/* Column 2 */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#clients">Clients</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          
          {/* Column 3 */}
          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="contact-info">
              <li>
                <Mail size={16} />
                <a href="mailto:info@outvisionsolutions.com">info@outvisionsolutions.com</a>
              </li>
              <li>
                <Phone size={16} />
                <span>9939370801 <br/> 6201975775</span>
              </li>
              <li>
                <MapPin size={16} />
                <span style={{ fontSize: '14px' }}>
                  <strong>Ranchi:</strong> 203, 2nd Floor, Niranjana Complex, Opp. Sidhu Kanhu Park, Kanke Road, Ranchi – 834008
                </span>
              </li>
              <li>
                <MapPin size={16} />
                <span style={{ fontSize: '14px' }}>
                  <strong>Patna:</strong> Ambedkar Nagar, Bailey Road, Patna, Bihar 800014
                </span>
              </li>
            </ul>
          </div>
          
          {/* Column 4 */}
          <div className="footer-col">
            <h4>Subscribe Form</h4>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email Address" required />
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '10px' }}>Submit</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2018 by Outvision Solutions | <a href="http://www.outvisionsolutions.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-coral)' }}>www.outvisionsolutions.com</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
