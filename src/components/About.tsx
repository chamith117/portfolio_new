import React from "react";
import { ShieldCheck, BarChart3, BrainCircuit, Code2, MapPin, Mail, Phone, Calendar } from "lucide-react";

export default function About() {
  const interests = [
    {
      icon: <BrainCircuit size={20} />,
      title: "AI & Machine Learning",
      desc: "Specialized in Generative AI, Agentic AI architectures, RAG, and NLP models."
    },
    {
      icon: <Code2 size={20} />,
      title: "Full-Stack Development",
      desc: "Building scalable web apps using React, Next.js, Flask, Django, and modern DBs."
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "Quality Assurance",
      desc: "Automated testing experience using Cypress, Selenium, Postman, and API testing."
    },
    {
      icon: <BarChart3 size={20} />,
      title: "Business Analysis",
      desc: "Translating customer requirements into technical user stories, flows, and solutions."
    }
  ];

  return (
    <section className="section section-padding" id="about">
      <div className="glow-blob glow-blob-3"></div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient" id="about-section-heading">About Me</h2>
          <p className="section-subtitle">
            An aspiring IT professional driven by creating intelligent, automated solutions.
          </p>
        </div>

        <div className="about-grid">
          <div className="glass-card about-intro-card" id="about-profile-bio">
            <h3 style={{ fontSize: "1.8rem", color: "var(--text-primary)" }}>Professional Profile</h3>
            <p className="about-text">
              I am an aspiring IT professional specializing in transforming data into actionable insights, building AI-driven agentic applications, and developing robust software platforms. With a solid foundation in computer science and hands-on experience as a Data Analyst, I bridge the gap between technical complexity and business logic.
            </p>
            <p className="about-text">
              My target is to design and develop intelligent, scalable products that solve real-world problems. I am eager to learn, adapt to emerging technologies, and collaborate in team environments.
            </p>
            
            <h4 style={{ fontSize: "1.1rem", marginTop: "10px", color: "var(--text-primary)" }}>Areas of Focus:</h4>
            <div className="interests-grid">
              {interests.map((item, idx) => (
                <div key={idx} className="interest-item" id={`interest-item-${idx}`}>
                  <div className="interest-icon-wrap">
                    {item.icon}
                  </div>
                  <div>
                    <div className="interest-name">{item.title}</div>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card about-details-card" id="about-contact-details">
            <h3 style={{ fontSize: "1.8rem", color: "var(--text-primary)", marginBottom: "10px" }}>Personal Info</h3>
            
            <div className="detail-item" id="about-detail-location">
              <div className="detail-label">
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><MapPin size={14} /> Address</span>
              </div>
              <div className="detail-val">No 60E Kengalla Rd, Menikhinna, Sri Lanka</div>
            </div>

            <div className="detail-item" id="about-detail-email">
              <div className="detail-label">
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Mail size={14} /> Email</span>
              </div>
              <div className="detail-val">
                <a href="mailto:chamithperera117@gmail.com" style={{ color: "var(--primary)" }}>chamithperera117@gmail.com</a>
              </div>
            </div>

            <div className="detail-item" id="about-detail-phone">
              <div className="detail-label">
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Phone size={14} /> Phone</span>
              </div>
              <div className="detail-val">
                <a href="tel:+94775142783">+94 77 514 2783</a>
              </div>
            </div>

            <div className="detail-item" id="about-detail-education">
              <div className="detail-label">
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Calendar size={14} /> Graduation</span>
              </div>
              <div className="detail-val">BSc (Hons) in Computer Science (2025)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
