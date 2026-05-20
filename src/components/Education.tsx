import React from "react";
import { GraduationCap, Award, BookOpen } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  details: string;
  icon: React.ReactNode;
}

export default function Education() {
  const educationHistory: EducationItem[] = [
    {
      degree: "BSc (Hons) in Computer Science",
      institution: "Staffordshire University (via APIIT Sri Lanka)",
      year: "2022 - 2025",
      details: "Focusing on Software Engineering, Machine Learning, Deep Learning, and Cloud Architecture. Awarded BSc Degree in 2025.",
      icon: <GraduationCap size={24} />
    },
    {
      degree: "Pearson BTEC HND in Computing (Software Engineering)",
      institution: "APIIT Sri Lanka",
      year: "2020 - 2022",
      details: "Comprehensive coursework in programming foundations, database design, OOP, and data structures. Graduated in 2022.",
      icon: <Award size={24} />
    },
    {
      degree: "G.C.E. Advanced Level (Physical Science Stream)",
      institution: "Sri Sumangala College, Kandy",
      year: "2020",
      details: "Advanced Level secondary education majoring in Mathematics, Physics, and Chemistry.",
      icon: <BookOpen size={24} />
    }
  ];

  return (
    <section className="section section-padding" id="education">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient" id="education-section-heading">Education History</h2>
          <p className="section-subtitle">
            My academic foundation in Computer Science and Software Engineering.
          </p>
        </div>

        <div className="education-grid" id="education-history-grid">
          {educationHistory.map((item, idx) => (
            <div key={idx} className="glass-card edu-card" id={`edu-card-${idx}`}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ padding: "10px", borderRadius: "10px", background: "var(--primary-glow)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center" }} id={`edu-icon-${idx}`}>
                  {item.icon}
                </div>
                <span className="edu-date" id={`edu-date-${idx}`}>{item.year}</span>
              </div>
              <h3 className="edu-degree" style={{ color: "var(--text-primary)" }}>{item.degree}</h3>
              <h4 className="edu-school">{item.institution}</h4>
              <p className="edu-desc">{item.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
