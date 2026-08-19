import { ShieldCheck, MapPin, Users } from 'lucide-react';


const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content fade-in visible">
          <h1>Build Your Brand with Outvision Solutions</h1>
          <h2>A Digital Marketing Agency in Ranchi since 2018.</h2>
          
          <p className="hero-desc" style={{ marginBottom: '16px' }}>
            At Outvision Solutions, we believe in the power of ideas. We are a digital marketing agency based in Ranchi. We thrive on making a difference to brands and helping companies make powerful audience connections through :
          </p>
          <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginBottom: '32px', color: 'rgba(255, 255, 255, 0.8)', fontSize: '16px', lineHeight: '1.8' }}>
            <li>Social Media Ads. (Facebook/Insta/Youtube/etc.)</li>
            <li>Google Ads / SEO</li>
            <li>Graphics Designing</li>
            <li>Lead Generation Ads</li>
            <li>Logo Designing</li>
            <li>and many more...</li>
          </ul>
          
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">Talk to Us</a>
            <a href="#services" className="btn btn-outline">View Our Work</a>
          </div>
          
          <div className="trust-indicators">
            <div className="trust-item">
              <ShieldCheck className="trust-icon" size={20} />
              <span>Since 2018</span>
            </div>
            <div className="trust-item">
              <MapPin className="trust-icon" size={20} />
              <span>Ranchi & Patna</span>
            </div>
            <div className="trust-item">
              <Users className="trust-icon" size={20} />
              <span>50+ Happy Clients</span>
            </div>
          </div>
        </div>
        
        <div className="hero-image fade-in visible" style={{ transitionDelay: '0.2s' }}>
          {/* Use the generated image if available, else a placeholder */}
          <img 
            src="/hero-illustration.jpg" 
            alt="Digital Marketing Dashboard" 
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
