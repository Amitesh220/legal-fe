import { FileText, BookOpen, ShieldCheck, Scale, Landmark, BarChart, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const servicesList = [
    {
      id: "gst",
      icon: <FileText size={40} />,
      title: "GST & Indirect Taxation",
      desc: "Complete GST advisory and compliance services.",
      features: [
        "GST Registration & Modification",
        "Monthly/Quarterly Return Filing",
        "GST Refund Claims",
        "Representation before GST Appellate Authorities",
        "Handling Departmental Notices & Audits"
      ]
    },
    {
      id: "income-tax",
      icon: <BookOpen size={40} />,
      title: "Income Tax & Direct Tax",
      desc: "Strategic tax planning and litigation support.",
      features: [
        "Corporate & Individual ITR Filing",
        "Tax Planning & Advisory",
        "TDS/TCS Returns & Compliance",
        "Assessment Proceedings (Faceless & Regular)",
        "ITAT Representation"
      ]
    },
    {
      id: "trademark",
      icon: <ShieldCheck size={40} />,
      title: "IPR & Trademark Services",
      desc: "Protecting your brand identity legally.",
      features: [
        "Trademark Search & Registration",
        "Reply to Examination Reports & Objections",
        "Trademark Renewal & Restoration",
        "Notice for Trademark Infringement",
        "Copyright Registration"
      ]
    },
    {
      id: "corporate",
      icon: <Scale size={40} />,
      title: "Corporate & Business Compliance",
      desc: "Structuring businesses for long-term legal safety.",
      features: [
        "Company/LLP/Partnership Incorporation",
        "Annual ROC Compliances",
        "Drafting Commercial Contracts",
        "MSME (Udyam) Registration",
        "FSSAI & Trade Licenses"
      ]
    }
  ];

  return (
    <div className="services-page pt-32">
      <div className="container">
        <div className="section-header text-center">
          <h1 className="page-title">Our Expertise</h1>
          <p className="page-subtitle">Comprehensive legal and financial solutions designed to protect and propel your business forward.</p>
        </div>

        <div className="services-list">
          {servicesList.map((srv) => (
            <div key={srv.id} className="service-row card">
              <div className="service-icon-box">
                {srv.icon}
              </div>
              <div className="service-details">
                <h2 className="service-title">{srv.title}</h2>
                <p className="service-desc">{srv.desc}</p>
                <ul className="service-features">
                  {srv.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
                <Link to={`/portal?service=${srv.id}`} className="btn btn-outline mt-4">Enquire Now</Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="consultation-banner mt-32 text-center">
          <h2>Need a custom legal strategy?</h2>
          <p>Book a consultation to discuss your specific requirements directly with Advocate Amitesh Mishra.</p>
          <Link to="/portal" className="btn mt-4">Book Consultation</Link>
        </div>
      </div>
    </div>
  );
};
export default Services;
