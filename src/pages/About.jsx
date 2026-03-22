import { Award, GraduationCap, Building } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page pt-32">
      <div className="container">
        <h1 className="page-title text-center">Advocate Profile</h1>
        
        <div className="profile-card card">
          <div className="profile-grid">
            <div className="profile-image-container">
              <div className="profile-image-placeholder">
                <span className="initials">AM</span>
              </div>
            </div>
            <div className="profile-content">
              <h2 className="profile-name">Adv. Amitesh Mishra</h2>
              <p className="profile-title">Founder & Managing Partner, Mishra Legal & Tax Associates</p>
              <div className="profile-bio">
                <p>
                  With over 15 years of dedicated practice in taxation and corporate litigation, Adv. Amitesh Mishra is a renowned expert in structuring legal compliances for businesses across India.
                </p>
                <p className="mt-4">
                  His expertise spans GST appellate tribunals, Income Tax appeals, and trademark disputes. He focuses on delivering strategic, results-driven legal counsel to protect clients' commercial interests and ensure seamless regulatory adherence.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="credentials-grid">
          <div className="cred-card card">
            <GraduationCap className="cred-icon" size={32} />
            <h3>Education</h3>
            <ul className="cred-list">
              <li>LL.B., Campus Law Centre, Delhi University</li>
              <li>B.Com (Hons.), Shri Ram College of Commerce</li>
              <li>Diploma in Cyber Law & Intellectual Property</li>
            </ul>
          </div>
          
          <div className="cred-card card">
            <Award className="cred-icon" size={32} />
            <h3>Bar Council Registration</h3>
            <ul className="cred-list">
              <li>Enrolled with Bar Council of Delhi</li>
              <li>Registration No: D/XXXX/2XXX</li>
              <li>Member, Delhi High Court Bar Association</li>
            </ul>
          </div>

          <div className="cred-card card">
            <Building className="cred-icon" size={32} />
            <h3>Practice Courts</h3>
            <ul className="cred-list">
              <li>Supreme Court of India</li>
              <li>Delhi High Court</li>
              <li>Customs, Excise and Service Tax Appellate Tribunal (CESTAT)</li>
              <li>Income Tax Appellate Tribunal (ITAT)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;
