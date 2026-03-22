import { ArrowRight, BookOpen, ShieldCheck, Scale, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-badge">Expert Legal Counsel</div>
          <h1 className="hero-title">Navigate Legal & Tax Complexity with Confidence</h1>
          <p className="hero-text">
            Mishra Legal & Tax Associates provides comprehensive solutions for GST, Income Tax, Trademarks, and Corporate Compliance across India.
          </p>
          <div className="hero-actions">
            <Link to="/portal" className="btn btn-hero">Book Consultation <ArrowRight size={18} /></Link>
            <Link to="/services" className="btn btn-outline btn-hero">Explore Services</Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section intro-section">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-text">
              <h2 className="section-title" style={{textAlign: 'left'}}>Dedicated to Your Success & Security</h2>
              <p>With years of specialized experience in Indian tax law and corporate regulations, we ensure that your business remains compliant, protected, and positioned for growth.</p>
              <p className="mt-4">We believe in proactive legal strategies rather than reactive problem-solving, acting as your trusted partners in every legal and financial matter.</p>
              <Link to="/about" className="link-arrow mt-4">Read Advocate Profile <ArrowRight size={16}/></Link>
            </div>
            <div className="intro-stats">
              <div className="stat-card">
                <span className="stat-num">500+</span>
                <span className="stat-label">Clients Served</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">98%</span>
                <span className="stat-label">Success Rate</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">15+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">24/7</span>
                <span className="stat-label">Client Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="section practice-section">
        <div className="container">
          <h2 className="section-title">Core Practice Areas</h2>
          <div className="practice-grid">
            <div className="card practice-card">
              <div className="practice-icon"><FileText size={40} /></div>
              <h3>GST & Indirect Tax</h3>
              <p>Registration, return filing, notice handling, and appellate tribunal representation.</p>
              <Link to="/services" className="link-arrow">Learn more <ArrowRight size={16}/></Link>
            </div>
            <div className="card practice-card">
              <div className="practice-icon"><BookOpen size={40} /></div>
              <h3>Income Tax & Direct Tax</h3>
              <p>Corporate tax planning, assessment proceedings, and litigation support.</p>
              <Link to="/services" className="link-arrow">Learn more <ArrowRight size={16}/></Link>
            </div>
            <div className="card practice-card">
              <div className="practice-icon"><ShieldCheck size={40} /></div>
              <h3>IPR & Trademark</h3>
              <p>Brand protection, trademark registration, objection replies, and infringement notices.</p>
              <Link to="/services" className="link-arrow">Learn more <ArrowRight size={16}/></Link>
            </div>
            <div className="card practice-card">
              <div className="practice-icon"><Scale size={40} /></div>
              <h3>Corporate Compliance</h3>
              <p>Company incorporation, ROC compliances, and legal contract drafting.</p>
              <Link to="/services" className="link-arrow">Learn more <ArrowRight size={16}/></Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container text-center">
          <h2 className="section-title" style={{marginBottom: '1rem', color: 'var(--color-primary)'}}>Ready to secure your business?</h2>
          <p style={{marginBottom: '2rem', color: 'var(--color-primary)'}}>Schedule a consultation with our experienced legal team today.</p>
          <Link to="/portal" className="btn btn-hero" style={{backgroundColor: 'var(--color-primary)', color: 'var(--color-accent)'}}>Get Started</Link>
        </div>
      </section>
    </div>
  );
};
export default Home;
