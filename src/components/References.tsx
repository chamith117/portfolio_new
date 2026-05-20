import React from "react";
import { Mail, Phone, UserCheck } from "lucide-react";

interface Referee {
  name: string;
  role: string;
  company: string;
  phone: string;
  email: string;
}

export default function References() {
  const referencesList: Referee[] = [
    {
      name: "Mrs. Anutthara Senanayaka",
      role: "Head of Operations",
      company: "APIIT - Kandy",
      phone: "+94778214397",
      email: "anutthara@apiit.lk"
    },
    {
      name: "Ms. Nipuni Dilanka",
      role: "Executive HR",
      company: "Virtusa Pvt Ltd, Colombo 09",
      phone: "+94765409998",
      email: "ndilanka@virtusa.com"
    }
  ];

  return (
    <section className="section section-padding" id="references">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient" id="references-section-heading">References</h2>
          <p className="section-subtitle">
            Academic and professional references who can vouch for my skills and character.
          </p>
        </div>

        <div className="references-grid" id="references-cards-grid">
          {referencesList.map((ref, idx) => (
            <div key={idx} className="glass-card ref-card" id={`ref-card-${idx}`}>
              <div className="ref-header">
                <div className="ref-avatar" id={`ref-avatar-${idx}`}>
                  {ref.name.split(" ").slice(-1)[0][0] || <UserCheck size={20} />}
                </div>
                <div className="ref-meta">
                  <span className="ref-name" style={{ color: "var(--text-primary)" }}>{ref.name}</span>
                  <span className="ref-title">
                    {ref.role}, <span style={{ color: "var(--primary)", fontWeight: 500 }}>{ref.company}</span>
                  </span>
                </div>
              </div>
              
              <div className="ref-contact-info" id={`ref-contact-info-${idx}`}>
                <div className="ref-contact-row">
                  <Phone size={14} style={{ color: "var(--secondary)" }} />
                  <a href={`tel:${ref.phone}`} id={`ref-phone-link-${idx}`}>{ref.phone}</a>
                </div>
                <div className="ref-contact-row">
                  <Mail size={14} style={{ color: "var(--secondary)" }} />
                  <a href={`mailto:${ref.email}`} id={`ref-email-link-${idx}`}>{ref.email}</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
