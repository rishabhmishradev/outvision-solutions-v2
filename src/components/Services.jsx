import { Megaphone, Palette, Share2, PenTool } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Megaphone size={40} />,
      title: "Lead Generation Ads",
      tagline: "Results You'll Love",
      desc: "Boost your brand identity and generate Leads through ads on Facebook and Instagram. We expertise in Lead Generation Ads for B2B & B2C both."
    },
    {
      icon: <Palette size={40} />,
      title: "Graphics Designing",
      tagline: "Let Us Handle Everything",
      desc: "Our approach to Creative Design will give your business that extra boost that it needs. Share these designs on Whatsapp & Social Media."
    },
    {
      icon: <Share2 size={40} />,
      title: "Social Media Ads",
      tagline: "We Do It Right",
      desc: "We understand your brand and finds the most effective way to convey that to your audience by promoting your Business through Ads on Social Media Platforms like Facebook, Instagram, Twitter, Youtube, Etc. From strategy to implementation, we've got the answer !!"
    },
    {
      icon: <PenTool size={40} />,
      title: "Logo Designing",
      tagline: "The Face of your Business",
      desc: "A logo is an important part of your company's brand, and makes a significant impact on a company's public perception. In fact, a logo is one of the most important branding investments a business can make."
    }
  ];

  return (
    <section id="services">
      <div className="container">
        <div className="section-header">
          <h3 style={{ color: 'var(--accent-coral)', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>What We Do</h3>
          <h2>What Sets Us Apart</h2>
          <p style={{ maxWidth: '800px', margin: '0 auto', color: '#666' }}>
            There's no formula for success. No matter the company size, every company is unique and requires round-the-clock attention from industry-experts to deliver content that will connect them to their audience — that's where we come in.
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon-wrap">
                {service.icon}
              </div>
              <h3 style={{ color: 'var(--accent-coral)', fontSize: '20px', marginBottom: '4px' }}>{service.title}</h3>
              <p style={{ color: 'var(--primary-navy)', fontWeight: '600', marginBottom: '16px', fontSize: '14px' }}>{service.tagline}</p>
              <p style={{ color: '#555', fontSize: '15px' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
