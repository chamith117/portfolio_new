"use client";

import React, { useState } from "react";
import { Brain, Code, Database, ShieldAlert, Award, Globe } from "lucide-react";

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  skills: string[];
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const skillCategories: SkillCategory[] = [
    {
      id: "ai-ml",
      name: "AI & Machine Learning",
      icon: <Brain size={18} />,
      skills: [
        "Machine Learning (Random Forest, Regression, Classification)",
        "Deep Learning (RNN, CNN, LSTM)",
        "Generative AI",
        "Agentic AI",
        "NLP & Transformers (Hugging Face, OpenAI)",
        "Retrieval-Augmented Generation (RAG)",
        "AI-driven Applications",
        "pandas",
        "NumPy",
        "scikit-learn",
        "matplotlib",
        "seaborn",
        "Plotly"
      ]
    },
    {
      id: "dev",
      name: "Languages & Frameworks",
      icon: <Code size={18} />,
      skills: [
        "Python",
        "Java",
        "JavaScript",
        "PHP",
        "React",
        "Flask",
        "Django",
        "Tailwind CSS",
        "Streamlit",
        "Laravel",
        "WordPress",
        "Spring Boot"
      ]
    },
    {
      id: "data-cloud",
      name: "Databases & Cloud",
      icon: <Database size={18} />,
      skills: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "Pinecone (Vector DB)",
        "ChromaDB",
        "Microsoft Azure",
        "Firebase",
        "Docker",
        "Git",
        "GitHub"
      ]
    },
    {
      id: "qa-auto",
      name: "QA & Automation",
      icon: <ShieldAlert size={18} />,
      skills: [
        "Cypress",
        "Selenium",
        "Postman",
        "n8n (Workflow Automation)",
        "API Testing",
        "UI Testing",
        "Manual Testing"
      ]
    },
    {
      id: "marketing-design",
      name: "Marketing & Design",
      icon: <Globe size={18} />,
      skills: [
        "Google Analytics",
        "Google Ads",
        "Meta Ads Manager",
        "Mailchimp",
        "SEO (Search Engine Optimization)",
        "Figma",
        "Canva",
        "Adobe Suite Concepts"
      ]
    }
  ];

  const filteredCategories = activeTab === "all" 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section className="section section-padding" id="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient" id="skills-section-heading">Technical Skills</h2>
          <p className="section-subtitle">
            A comprehensive overview of the libraries, frameworks, languages, and automation tools I work with.
          </p>
        </div>

        {/* Dynamic Category Selector Tabs */}
        <div className="skills-nav" id="skills-category-tabs">
          <button
            onClick={() => setActiveTab("all")}
            className={`skills-tab-btn ${activeTab === "all" ? "active" : ""}`}
            id="skills-tab-btn-all"
          >
            All Skills
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`skills-tab-btn ${activeTab === cat.id ? "active" : ""}`}
              id={`skills-tab-btn-${cat.id}`}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                {cat.icon}
                {cat.name}
              </span>
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-grid" id="skills-display-grid">
          {filteredCategories.map((category) => (
            <div key={category.id} className="glass-card skills-card" id={`skills-card-${category.id}`}>
              <h3 className="skill-cat-title">
                <span style={{ color: "var(--primary)", display: "flex", alignItems: "center" }}>
                  {category.icon}
                </span>
                {category.name}
              </h3>
              
              <div className="skill-list">
                {category.skills.map((skill, skillIdx) => (
                  <span 
                    key={skillIdx} 
                    className="skill-tag"
                    id={`skill-tag-${category.id}-${skillIdx}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
