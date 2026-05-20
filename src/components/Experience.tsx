import React from "react";
import { Briefcase, Calendar, Award } from "lucide-react";

interface Job {
  company: string;
  role: string;
  duration: string;
  description: string;
  highlights: string[];
}

export default function Experience() {
  const experiences: Job[] = [
    {
      company: "eBeyonds Pvt Ltd",
      role: "Data Analyst",
      duration: "Present",
      description: "Specializing in data science, marketing analytics, AI automation, and search engine optimization (SEO). Transforming raw business metrics into visual, actionable stories and performance strategies.",
      highlights: [
        "Transformed complex datasets into actionable insights and Power BI dashboards.",
        "Built AI automation workflows (e.g. n8n) to streamline marketing and data operations.",
        "Optimized digital performance and visibility through SEO strategies and marketing analytics.",
        "Applied data science concepts to enhance user retention and campaign performance."
      ]
    },
    {
      company: "Freelancer at Fiverr",
      role: "IT Services & Digital Marketing specialist",
      duration: "Freelance",
      description: "Delivering customized web development, search engine optimization (SEO), and social media growth strategies for global clients, ensuring high-quality, timely deliveries.",
      highlights: [
        "Developed and optimized client websites focusing on load speed, mobile UX, and organic rankings.",
        "Formulated and implemented growth strategies to boost social media and search engine visibility.",
        "Provided technical consulting and custom software integrations based on client specifications.",
        "Maintained high ratings and repeat business by focusing on detail and excellent client communication."
      ]
    },
    {
      company: "Zephyra Tech",
      role: "Business Analyst Intern",
      duration: "Internship",
      description: "Collaborated in agile environments to bridge user needs and technical implementation through structured requirement analysis and process maps.",
      highlights: [
        "Gathered client requirements and drafted detailed use cases, user flows, and user stories.",
        "Supported system architecture documentation and business process improvement designs.",
        "Collaborated with developers and QA engineers to align features with business objectives.",
        "Participated in sprint reviews, planning, and backlog refinement sessions."
      ]
    }
  ];

  return (
    <section className="section section-padding" id="experience">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient" id="experience-section-heading">Work Experience</h2>
          <p className="section-subtitle">
            A chronological timeline of my professional journey in data analytics, freelancing, and business analysis.
          </p>
        </div>

        <div className="timeline" id="experience-timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item" id={`timeline-item-${idx}`}>
              <div className="timeline-dot"></div>
              
              <div className="glass-card timeline-card" id={`timeline-card-${idx}`}>
                <div className="timeline-date">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <Calendar size={12} />
                    {exp.duration}
                  </span>
                </div>
                <h3 className="timeline-role">{exp.role}</h3>
                <h4 className="timeline-company">{exp.company}</h4>
                <p className="timeline-body" style={{ marginBottom: "14px", color: "var(--text-secondary)" }}>
                  {exp.description}
                </p>
                <ul style={{ paddingLeft: "20px", color: "var(--text-muted)", fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "6px" }}>
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} id={`timeline-card-${idx}-bullet-${hIdx}`}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
