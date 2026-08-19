import { useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhoWeAre from './components/WhoWeAre';
import Services from './components/Services';
import StatsBar from './components/StatsBar';
import PromoBanner from './components/PromoBanner';
import LeadForm from './components/LeadForm';
import Clients from './components/Clients';
import Footer from './components/Footer';

function App() {
  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.fade-in, section');
    hiddenElements.forEach((el) => {
      if(el.tagName.toLowerCase() === 'section') {
         el.classList.add('fade-in');
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <WhoWeAre />
      <Services />
      <StatsBar />
      <PromoBanner />
      <LeadForm />
      <Clients />
      <Footer />
    </>
  );
}

export default App;
