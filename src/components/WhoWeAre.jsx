const WhoWeAre = () => {
  return (
    <section id="about" className="who-we-are">
      <div className="container who-grid">
        <div className="who-content">
          <h3 style={{ color: 'var(--accent-coral)', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '16px' }}>WHO ARE WE ?</h3>
          <p style={{ fontSize: '16px', color: '#555' }}>
            We've been helping brands develop and define their voice since 2018. We are a Digital Marketing Agency based in <strong>Ranchi & Patna</strong> that specializes in creatives outside of the box design, Social Media Ads & Website Development for your local business. Get in touch so that we can <em>kickstart</em> your branding today.
          </p>
          <a href="#contact" className="btn btn-primary" style={{ marginTop: '16px' }}>Get in Touch</a>
        </div>
        
        <div className="stat-cards">
          <div className="stat-card">
            <div className="stat-number">6+</div>
            <div className="stat-label">Years of Experience</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">50+</div>
            <div className="stat-label">Clients Served</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">200+</div>
            <div className="stat-label">Campaigns Run</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">10+</div>
            <div className="stat-label">Industries Covered</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
