"use client";

import React, { useState, useEffect } from "react";
import { Folder, ExternalLink, Star, GitFork, Plus, Minus } from "lucide-react";

// Inline custom Github SVG to resolve version inconsistencies
const Github = ({ size = 20, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface CuratedProject {
  title: string;
  description: string;
  category: "ai-ml" | "web-dev" | "data-ba" | "systems";
  tags: string[];
  github?: string;
  link?: string;
  featured: boolean;
}

interface GithubRepo {
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
}

export default function Projects() {
  const [showAllCurated, setShowAllCurated] = useState(false);
  const [gitHubRepos, setGitHubRepos] = useState<GithubRepo[]>([]);
  const [reposLoading, setReposLoading] = useState(true);
  const [reposError, setReposError] = useState(false);

  const curatedProjects: CuratedProject[] = [
    {
      title: "AI WhatsApp Bot — Automated Messaging & Smart Replies",
      description: "Built a fully automated WhatsApp bot using Node.js and the WhatsApp Web API (whatsapp-web.js) that handles real-time incoming messages, sends intelligent auto-replies powered by an AI language model, manages multi-session user states, and integrates custom keyword triggers for business workflows and lead generation.",
      category: "ai-ml",
      tags: ["Node.js", "whatsapp-web.js", "Generative AI", "REST API", "Automation", "JavaScript"],
      github: "https://github.com/chamith117",
      featured: true
    },
    {
      title: "AI-Powered Legal Chatbot for Sri Lankan Finance Law",
      description: "Built an AI chatbot to interpret Sri Lankan finance law documents, providing Yes/No answers and references with concise explanations. Ideal for financial firms checking legal compliance.",
      category: "ai-ml",
      tags: ["Python", "Streamlit", "RAG", "Hugging Face", "Transformers", "Firebase"],
      github: "https://github.com/chamith117",
      featured: true
    },
    {
      title: "ML & Gen AI-Based Web Application for Travel Planning",
      description: "Developed a comprehensive final-year web app generating personalized itineraries and cost predictions. Integrates Cohere LLM and scikit-learn models for cost tiers (Budget, Mid-Range, Premium).",
      category: "ai-ml",
      tags: ["Python", "Streamlit", "Machine Learning", "Generative AI", "Cohere API", "Firebase"],
      github: "https://github.com/chamith117",
      featured: true
    },
    {
      title: "Data Management and Analysis Web Application",
      description: "Created an interactive workspace for uploading, storing, filtering, and visualizing datasets dynamically. Utilizes MongoDB for schema-less data storage.",
      category: "data-ba",
      tags: ["Python", "Streamlit", "MongoDB", "Pandas", "Matplotlib", "Seaborn"],
      github: "https://github.com/chamith117",
      featured: true
    },
    {
      title: "Pet Shop E-Commerce Platform",
      description: "Designed and engineered a fully responsive WordPress and WooCommerce storefront featuring advanced custom fields (ACF), product reviews, and secure checkout configurations.",
      category: "web-dev",
      tags: ["WordPress", "WooCommerce", "ACF", "Elementor", "PHP", "CSS"],
      featured: true
    },
    {
      title: "E-Commerce Website for Jewelry Shop",
      description: "Developed a highly aesthetic responsive online store with high-end image galleries, secure payment gateways, and custom promotional banners.",
      category: "web-dev",
      tags: ["WordPress", "WooCommerce", "ACF", "Elementor", "Custom CSS"],
      featured: false
    },
    {
      title: "Java GUI Data Management System",
      description: "Implemented a full desktop application featuring robust CRUD operations and MySQL backend connection for corporate inventory management.",
      category: "systems",
      tags: ["Java", "Swing GUI", "MySQL", "JDBC", "Database normalization"],
      github: "https://github.com/chamith117",
      featured: false
    },
    {
      title: "C# Terminal Ticket Management System",
      description: "Built a console-based software project to log, track, and resolve IT customer support issues with data persistence and reporting capabilities.",
      category: "systems",
      tags: ["C#", "Terminal App", ".NET Core", "Object-Oriented Design"],
      github: "https://github.com/chamith117",
      featured: false
    },
    {
      title: "PHP & MySQL Travel Blog Website",
      description: "Developed a dynamic travel platform with custom admin dashboards, user authentication, content moderation, and real-time external API integrations.",
      category: "web-dev",
      tags: ["HTML", "CSS", "PHP", "MySQL", "Third-Party REST APIs"],
      github: "https://github.com/chamith117",
      featured: false
    },
    {
      title: "Interactive Business Intelligence Dashboard",
      description: "Designed a multi-page Power BI dashboard visualizing business KPIs, marketing metrics, and sales conversion funnels with clean data normalization.",
      category: "data-ba",
      tags: ["Power BI", "DAX", "Data Analytics", "Power Query", "Excel"],
      featured: true
    },
    {
      title: "Python Terminal Quiz Bot",
      description: "Created a lightweight quiz CLI bot with multiple choice scoring systems, countdown timers, and final scoring breakdowns.",
      category: "systems",
      tags: ["Python", "CLI", "JSON Data File", "Algorithms"],
      github: "https://github.com/chamith117",
      featured: false
    },
    {
      title: "WordPress Travel Blog with Yoast SEO",
      description: "Set up a content site optimized for organic reach. Fully responsive designs integrating Yoast SEO, caching plugins, and search visibility tactics.",
      category: "web-dev",
      tags: ["WordPress", "Yoast SEO", "Elementor", "SEO Optimization"],
      featured: false
    }
  ];

  useEffect(() => {
    // Fetch live repos from GitHub API
    fetch("https://api.github.com/users/chamith117/repos?sort=updated&per_page=6")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        // filter out forks to show original work if possible
        const repos = data.map((repo: any) => ({
          name: repo.name,
          description: repo.description || "No description provided. Click below to explore the codebase.",
          html_url: repo.html_url,
          stargazers_count: repo.stargazers_count,
          forks_count: repo.forks_count,
          language: repo.language || "Web Stack"
        }));
        setGitHubRepos(repos);
        setReposLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching GitHub repos:", err);
        setReposError(true);
        setReposLoading(false);
      });
  }, []);

  const visibleCurated = showAllCurated 
    ? curatedProjects 
    : curatedProjects.filter((p) => p.featured);

  return (
    <section className="section section-padding" id="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient" id="projects-section-heading">Showcase Projects</h2>
          <p className="section-subtitle">
            A selection of my professional products, final-year projects, and design works.
          </p>
        </div>

        {/* Curated Projects Grid */}
        <div className="projects-grid" id="curated-projects-grid">
          {visibleCurated.map((project, idx) => (
            <div key={idx} className="glass-card project-card" id={`project-card-${idx}`}>
              <div className="project-card-header">
                <Folder className="project-folder-icon" size={32} />
                <div className="project-card-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card-link"
                      aria-label="GitHub Repository"
                      id={`project-card-${idx}-github-link`}
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card-link"
                      aria-label="External Link"
                      id={`project-card-${idx}-external-link`}
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-title" style={{ color: "var(--text-primary)" }}>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              
              <div className="project-tech-list">
                {project.tags.map((tag, tagIdx) => (
                  <span 
                    key={tagIdx} 
                    className="project-tech-badge"
                    id={`project-card-${idx}-tag-${tagIdx}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Toggle Curated Projects */}
        <button
          onClick={() => setShowAllCurated(!showAllCurated)}
          className="btn btn-secondary github-load-btn"
          id="toggle-all-projects-btn"
        >
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {showAllCurated ? (
              <>
                <Minus size={16} /> Show Featured Only
              </>
            ) : (
              <>
                <Plus size={16} /> Load More Projects ({curatedProjects.length - visibleCurated.length} left)
              </>
            )}
          </span>
        </button>

        {/* GitHub Live Feed Section */}
        <div className="github-repos-container" id="live-github-repos-section">
          <div className="section-header" style={{ marginBottom: "40px" }}>
            <h3 style={{ fontSize: "1.8rem", color: "var(--text-primary)" }}>
              Live GitHub Repositories
            </h3>
            <p className="section-subtitle" style={{ fontSize: "0.9rem" }}>
              Fetched dynamically from my GitHub feed (<a href="https://github.com/chamith117" target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary)" }}>chamith117</a>).
            </p>
          </div>

          {reposLoading ? (
            <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-muted)" }} id="github-loading-indicator">
              <div className="animate-float" style={{ display: "inline-block", color: "var(--primary)", fontSize: "1.5rem", fontWeight: 700 }}>
                Loading GitHub Repository Feed...
              </div>
            </div>
          ) : reposError || gitHubRepos.length === 0 ? (
            <div style={{ textAlign: "center", padding: "30px", background: "var(--card-bg)", borderRadius: "12px", border: "1px solid var(--card-border)" }} id="github-error-msg">
              <p style={{ color: "var(--text-muted)" }}>
                Failed to fetch repositories dynamically or rate limit exceeded. Visit my profile directly at:
              </p>
              <a
                href="https://github.com/chamith117"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ marginTop: "16px", display: "inline-flex" }}
                id="github-fallback-profile-btn"
              >
                <Github size={18} />
                github.com/chamith117
              </a>
            </div>
          ) : (
            <div className="projects-grid" id="github-api-repos-grid">
              {gitHubRepos.map((repo, idx) => (
                <div key={idx} className="glass-card project-card" style={{ minHeight: "260px" }} id={`github-repo-card-${idx}`}>
                  <div className="project-card-header">
                    <Folder style={{ color: "var(--secondary)" }} size={24} />
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card-link"
                      aria-label="GitHub Repository"
                      id={`github-repo-link-${idx}`}
                    >
                      <Github size={18} />
                    </a>
                  </div>

                  <h4 className="project-title" style={{ fontSize: "1.15rem", color: "var(--text-primary)" }}>{repo.name}</h4>
                  <p className="project-desc" style={{ fontSize: "0.85rem" }}>{repo.description}</p>
                  
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    <span style={{ fontWeight: 600, color: "var(--primary)" }}>{repo.language}</span>
                    <div style={{ display: "flex", gap: "12px" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <Star size={12} /> {repo.stargazers_count}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <GitFork size={12} /> {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
