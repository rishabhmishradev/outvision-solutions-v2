import { Rocket } from 'lucide-react';

const PromoBanner = () => {
  return (
    <section className="promo-banner">
      <div className="container">
        <Rocket size={48} style={{ margin: '0 auto 24px', opacity: 0.9 }} />
        <h2>Boost Your Business With Digital Marketing</h2>
        <a href="#contact" className="btn btn-outline" style={{ marginTop: '16px', fontSize: '18px', padding: '14px 32px' }}>
          Start Your Campaign Today
        </a>
      </div>
    </section>
  );
};

export default PromoBanner;
