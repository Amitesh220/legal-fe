import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import './ClientPortal.css';

const API_URL = 'http://localhost:5000/api';

const ClientPortal = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('consultation');
  const [status, setStatus] = useState({ loading: false, error: null, success: false });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const service = params.get('service');
    if (service && ['gst', 'income-tax', 'trademark', 'corporate'].includes(service)) {
      if (service === 'corporate') setActiveTab('consultation');
      else setActiveTab(service);
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: null, success: false });
    
    const formData = new FormData(e.target);
    let endpoint = `/forms/${activeTab}`;
    if (activeTab === 'gst') endpoint = '/forms/gst-registration';

    try {
      const res = await axios.post(`${API_URL}${endpoint}`, formData);
      if (res.data.success) {
        setStatus({ loading: false, error: null, success: true });
        e.target.reset();
        setTimeout(() => setStatus(s => ({ ...s, success: false })), 5000);
      }
    } catch (err) {
      console.error(err);
      setStatus({ loading: false, error: 'Submission failed. Please check your network and try again.', success: false });
    }
  };

  const tabs = [
    { id: 'consultation', label: 'Consultation' },
    { id: 'gst', label: 'GST Registration' },
    { id: 'income-tax', label: 'Income Tax' },
    { id: 'trademark', label: 'Trademark' },
    { id: 'callback', label: 'Request Callback' }
  ];

  return (
    <div className="portal-page pt-32">
      <div className="container">
        <div className="section-header text-center">
          <h1 className="page-title">Client Portal</h1>
          <p className="page-subtitle">Submit your requests securely. Our team will process your information with strict confidentiality.</p>
        </div>

        <div className="portal-container card">
          <div className="portal-sidebar">
            <ul className="portal-tabs">
              {tabs.map(tab => (
                <li key={tab.id}>
                  <button 
                    className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => { setActiveTab(tab.id); setStatus({ loading: false, error: null, success: false }); }}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="portal-content">
            {status.success && (
              <div className="alert alert-success">
                <CheckCircle2 size={20} />
                <span>Your request has been submitted successfully. We will get back to you shortly.</span>
              </div>
            )}
            
            {status.error && (
              <div className="alert alert-error">
                <AlertCircle size={20} />
                <span>{status.error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="portal-form">
              {/* Consultation Form */}
              {activeTab === 'consultation' && (
                <>
                  <h2 className="form-title">Book a Consultation</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input type="text" name="name" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input type="tel" name="phone" className="form-control" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input type="email" name="email" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Service Required</label>
                    <select name="service" className="form-control">
                      <option value="">Select a service</option>
                      <option value="GST">GST & Indirect Tax</option>
                      <option value="Income Tax">Income Tax</option>
                      <option value="Trademark">Trademark & IPR</option>
                      <option value="Corporate">Corporate Compliance</option>
                      <option value="Other">Other Legal Matter</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Brief Description of your case *</label>
                    <textarea name="message" className="form-control" required></textarea>
                  </div>
                </>
              )}

              {/* GST Form */}
              {activeTab === 'gst' && (
                <>
                  <h2 className="form-title">GST Registration</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Business Name *</label>
                      <input type="text" name="businessName" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Proprietor/Director Name *</label>
                      <input type="text" name="name" className="form-control" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input type="email" name="email" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone *</label>
                      <input type="tel" name="phone" className="form-control" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">PAN Number *</label>
                      <input type="text" name="pan" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Aadhaar Number *</label>
                      <input type="text" name="aadhaar" className="form-control" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Business Address *</label>
                    <textarea name="address" className="form-control" rows="2" required></textarea>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Estimated Turnover</label>
                      <input type="text" name="turnover" className="form-control" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Upload Documents (Zip/PDF)</label>
                      <input type="file" name="documentUrl" className="form-control" />
                    </div>
                  </div>
                </>
              )}

              {/* Income Tax Form */}
              {activeTab === 'income-tax' && (
                <>
                  <h2 className="form-title">Income Tax Return Filing</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input type="text" name="name" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">PAN Number *</label>
                      <input type="text" name="pan" className="form-control" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input type="email" name="email" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone *</label>
                      <input type="tel" name="phone" className="form-control" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Primary Income Source *</label>
                    <select name="incomeSource" className="form-control" required>
                      <option value="">Select Source</option>
                      <option value="Salary">Salary</option>
                      <option value="Business/Profession">Business/Profession</option>
                      <option value="Capital Gains">Capital Gains</option>
                      <option value="House Property">House Property</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Upload Form 16 / Documents</label>
                    <input type="file" name="documentUrl" className="form-control" />
                  </div>
                </>
              )}

              {/* Trademark Form */}
              {activeTab === 'trademark' && (
                <>
                  <h2 className="form-title">Trademark Registration</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Brand/Trademark Name *</label>
                      <input type="text" name="brandName" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Applicant Name *</label>
                      <input type="text" name="name" className="form-control" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input type="email" name="email" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone *</label>
                      <input type="tel" name="phone" className="form-control" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Business Type</label>
                    <select name="businessType" className="form-control">
                      <option value="Individual">Individual</option>
                      <option value="Proprietorship">Proprietorship</option>
                      <option value="Partnership/LLP">Partnership/LLP</option>
                      <option value="Private Limited">Private Limited</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Upload Logo Image</label>
                    <input type="file" name="logoUrl" className="form-control" accept="image/*" />
                  </div>
                </>
              )}

              {/* Callback Form */}
              {activeTab === 'callback' && (
                <>
                  <h2 className="form-title">Request a Callback</h2>
                  <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input type="text" name="name" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input type="tel" name="phone" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred Time to Call</label>
                    <input type="text" name="preferredTime" className="form-control" placeholder="e.g., Tomorrow morning, 2 PM - 4 PM" />
                  </div>
                </>
              )}

              <button type="submit" className="btn mt-4 submit-btn" disabled={status.loading}>
                {status.loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ClientPortal;
