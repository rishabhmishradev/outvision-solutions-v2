import { useState } from 'react';

const LeadForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    comments: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ firstName: '', lastName: '', email: '', phone: '', comments: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-text">
          <h3 style={{ color: 'var(--accent-coral)', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>Get a Quote</h3>
          <h2>Fair Prices, Assured.</h2>
          <p>
            Please fill up your requirement and we will contact you soon.
          </p>
          <div style={{ marginTop: '40px' }}>
            <h4 style={{ marginBottom: '16px' }}>Direct Contact</h4>
            <p><strong>Phone:</strong> 9939370801 | 6201975775</p>
            <p><strong>Email:</strong> info@outvisionsolutions.com</p>
          </div>
        </div>
        
        <div className="contact-form-card">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--success-teal)' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>✓</div>
              <h3>Thank you!</h3>
              <p>We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required placeholder="Enter your first name" />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Enter your last name" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone *</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Enter your phone" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="comments">Comments</label>
                <textarea id="comments" name="comments" value={formData.comments} onChange={handleChange} placeholder="Type your comments here..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>Submit</button>
              <span className="form-microcopy">We'll get back to you within 24 hours.</span>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
