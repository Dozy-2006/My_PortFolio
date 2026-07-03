"use client";

import React, { useState, useEffect } from "react";
import { ExternalLink, Layers, Cpu, CheckCircle2, AlertCircle, ArrowRight, FolderGit } from "lucide-react";
import { Github } from "./BrandIcons";
import { motion, AnimatePresence } from "framer-motion";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  fork: boolean;
}

const projects = [
  {
    id: "pharmoptima",
    title: "PharmOptima",
    subtitle: "AI-Powered Pharmacy ERP",
    category: "AI",
    image: null,
    customVisual: "pharmoptima",
    problem: "Pharmacy operations lose substantial revenue due to manual invoice entry errors, slow phonetic matching for regional drug names, and stock losses from expired medications.",
    architecture: "Python (Flask) REST API, PostgreSQL relational storage, Redis caching layer, XGBoost inventory forecasting engine, OpenCV OCR scanner, React client wrapper.",
    features: [
      "OCR Invoice Extraction: Scans and parses distributor invoices into digital tables in seconds.",
      "Phonetic Medicine Search: Double-metaphone algorithms to match fuzzy regional pronunciations to actual SKUs.",
      "Inventory Prediction: ML-driven tracking of drug sales to predict stock depletion cycles.",
      "XGBoost Forecasting: Tabular modeling for quarterly demand predictions.",
    ],
    challenges: "Handling highly skewed, noisy OCR invoice text with varying layouts. We solved this by implementing localized image preprocessing (OpenCV bilateral filtering) and regex coordinate mapping, improving field extraction accuracy from 62% to 94%.",
    technologies: ["Python", "Flask", "PostgreSQL", "Redis", "OpenCV", "XGBoost"],
    github: "https://github.com/Dozy-2006/project-pharm",
    demo: "#",
  },
  {
    id: "workflow-automation",
    title: "Administrative Workflow Automation System",
    subtitle: "Cloud-Based Business Process Automation",
    category: "Full Stack",
    image: null,
    customVisual: "workflow",
    problem: "Organizations waste hundreds of hours on paper approvals, manual database synchronization, validation checks, and spreadsheet logging.",
    architecture: "Node.js (Express) server, MongoDB (NoSQL) document schemas, Google Sheets API, Regex routing filters, Role-Based Access Control (RBAC) middleware.",
    features: [
      "Role-Based Access Control: Granular permissions for admins, managers, and agents.",
      "Google Sheets API Integration: Live dual-write synchronization of approved requests.",
      "Regex-Based Form Validation: Strict verification engine preventing malformed data entry.",
      "Automated DB Cleanups: Cron tasks purging expired transaction temp logs.",
    ],
    challenges: "Preventing transaction desyncs and API quota bottlenecks with Google Sheets. Resolved by implementing a Redis-based write-through queue, batching Sheets updates, and ensuring atomic rollback states in MongoDB.",
    technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Google Sheets API"],
    github: "https://github.com/Dozy-2006/My_Internship_project",
    demo: "#",
  },
  {
    id: "vehicle-scheduler",
    title: "Vehicle Scheduler Backend",
    subtitle: "Mathematical Fleet Optimization Service",
    category: "Backend",
    image: null,
    customVisual: "scheduler",
    problem: "Inefficient vehicle routing and manual load matching result in high logistics costs, low load utilization, and failure to meet strict scheduling SLAs.",
    architecture: "Node.js Express REST API, Knapsack Dynamic Programming solver, MongoDB coordinate matrix storage, Google Maps Directions integration.",
    features: [
      "Knapsack Optimization Solver: Dynamic programming models routing and capacity limits.",
      "Dynamic Dispatching Pipeline: Real-time traffic estimations and route rerouting.",
      "Scalable REST endpoints: Modular routes handling millions of geographic grid matrices.",
      "API Integration: External routing integrations to monitor real-time vehicle fleets.",
    ],
    challenges: "The dynamic scheduling problem represents an NP-hard challenge, resulting in server timeouts on larger datasets. Solved by implementing a heuristic approach (greedy initial allocation followed by tabu local refinement), reducing execution times from O(2^n) to sub-second.",
    technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Algorithms"],
    github: "https://github.com/Dozy-2006/Backend_Services",
    demo: "#",
  },
];

const PREDEFINED_REPOS: Repo[] = [
  {
    id: 101,
    name: "Healthcare-AI-Applications",
    description: "A heart disease predicting model using a CNN (Convolutional Neural Network) architecture to analyze medical datasets and classify cardiovascular risks.",
    html_url: "https://github.com/Dozy-2006/Healthcare-AI-Applications",
    stargazers_count: 0,
    forks_count: 0,
    language: "Python",
    fork: false
  },
  {
    id: 102,
    name: "My_Internship_project",
    description: "Cloud integrated business workflow automation system with role-based access control and live database synchronization.",
    html_url: "https://github.com/Dozy-2006/My_Internship_project",
    stargazers_count: 0,
    forks_count: 0,
    language: "JavaScript",
    fork: false
  },
  {
    id: 103,
    name: "project-pharm",
    description: "AI-driven pharmacy inventory forecasting, OCR invoice scanning processing pipelines, and drug database query engines.",
    html_url: "https://github.com/Dozy-2006/project-pharm",
    stargazers_count: 0,
    forks_count: 0,
    language: "Python",
    fork: false
  },
  {
    id: 104,
    name: "Citlali-Ai",
    description: "Advanced artificial intelligence agent interfaces, NLP models, and automated data processing tools.",
    html_url: "https://github.com/Dozy-2006/Citlali-Ai",
    stargazers_count: 0,
    forks_count: 0,
    language: "Python",
    fork: false
  }
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [githubRepos, setGithubRepos] = useState<Repo[]>([]);
  const [loadingRepos, setLoadingRepos] = useState(true);

  useEffect(() => {
    async function fetchRepos() {
      const repoNames = ["Healthcare-AI-Applications", "My_Internship_project", "project-pharm", "Citlali-Ai"];
      try {
        const promises = repoNames.map(async (name) => {
          const res = await fetch(`https://api.github.com/repos/Dozy-2006/${name}`);
          if (res.ok) {
            const data = await res.json();
            const fallback = PREDEFINED_REPOS.find(r => r.name === name);
            if (fallback) {
              if (!data.description) data.description = fallback.description;
              if (!data.language) data.language = fallback.language;
            }
            return data;
          }
          return PREDEFINED_REPOS.find(r => r.name === name) || null;
        });

        const results = await Promise.all(promises);
        const validResults = results.filter((r): r is Repo => r !== null);
        setGithubRepos(validResults.length > 0 ? validResults : PREDEFINED_REPOS);
      } catch (err) {
        console.error("Failed fetching GitHub repos", err);
        setGithubRepos(PREDEFINED_REPOS);
      } finally {
        setLoadingRepos(false);
      }
    }
    fetchRepos();
  }, []);

  const filteredProjects = projects.filter(
    (p) => filter === "All" || p.category === filter
  );

  return (
    <section id="projects" className="py-24 px-6 relative bg-background border-t border-card-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col">
            <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">03 / Works</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2 font-sans">Featured Projects</h2>
            <div className="w-12 h-1 bg-accent rounded-full mt-4" />
          </div>

          {/* Filtering Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl glass-panel border border-card-border self-start">
            {["All", "Backend", "AI", "Full Stack"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-accent text-white shadow-md shadow-accent/15"
                    : "text-text-muted hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Projects Grid */}
        <div className="flex flex-col gap-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="w-full flex flex-col justify-between p-8 sm:p-10 rounded-3xl glass-panel border border-card-border bg-zinc-950/10 hover:border-accent/15 transition-all duration-300"
              >
                <div className="flex flex-col gap-6">
                  {/* Header */}
                  <div>
                    <span className="text-xs sm:text-sm font-semibold text-accent tracking-wider font-mono bg-accent/5 px-2.5 py-1 rounded-full border border-accent/15">{project.subtitle}</span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground mt-3 tracking-tight">{project.title}</h3>
                  </div>

                  {/* Tech badging */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded font-mono text-xs bg-foreground/5 text-text-muted border border-card-border">{t}</span>
                    ))}
                  </div>

                  {/* Specifications */}
                  <div className="flex flex-col gap-5 mt-2">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-start">
                      <span className="md:col-span-3 text-xs sm:text-sm font-mono font-bold text-foreground flex items-center gap-1.5"><AlertCircle size={14} className="text-red-400" /> PROBLEM</span>
                      <p className="md:col-span-9 text-sm sm:text-base text-text-muted leading-relaxed">{project.problem}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-start">
                      <span className="md:col-span-3 text-xs sm:text-sm font-mono font-bold text-foreground flex items-center gap-1.5"><Layers size={14} className="text-blue-400" /> ARCHITECTURE</span>
                      <p className="md:col-span-9 text-sm text-text-muted leading-relaxed font-mono">{project.architecture}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-start">
                      <span className="md:col-span-3 text-xs sm:text-sm font-mono font-bold text-foreground flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-400" /> FEATURES</span>
                      <ul className="md:col-span-9 flex flex-col gap-2">
                        {project.features.map((feat) => {
                          const [title, body] = feat.split(": ");
                          return (
                            <li key={title} className="text-sm sm:text-base text-text-muted leading-relaxed">
                              <strong className="text-foreground/90">{title}:</strong> {body}
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-start">
                      <span className="md:col-span-3 text-xs sm:text-sm font-mono font-bold text-foreground flex items-center gap-1.5"><Cpu size={14} className="text-purple-400" /> CHALLENGES</span>
                      <p className="md:col-span-9 text-sm sm:text-base text-text-muted leading-relaxed bg-accent/5 p-4 rounded-xl border border-accent/10">{project.challenges}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 h-11 rounded-xl glass-panel hover:bg-foreground/5 text-foreground flex items-center gap-2 text-sm font-semibold cursor-pointer"
                  >
                    <Github size={16} />
                    Code Repository
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* GitHub Repos Section (More Projects) */}
        <div className="mt-32 pt-20 border-t border-card-border">
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16">
            <div className="p-3 rounded-full bg-accent/5 border border-accent/15 text-accent mb-4">
              <FolderGit size={24} />
            </div>
            <h3 className="text-2xl font-bold tracking-tight">More Projects on GitHub</h3>
            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              Below are repositories dynamically pulled from my GitHub profile. I regularly push helper tools, algorithmic codebases, and experimental AI pipelines.
            </p>
          </div>

          {loadingRepos ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-32 rounded-2xl glass-panel border border-card-border animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {githubRepos.map((repo) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="p-5 rounded-2xl glass-panel border border-card-border hover:border-accent/30 transition-all flex flex-col justify-between group min-h-[160px] h-auto cursor-pointer"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-mono text-sm font-bold text-foreground group-hover:text-accent transition-colors truncate max-w-[80%]">{repo.name}</h4>
                      <ExternalLink size={12} className="text-text-muted group-hover:text-accent transition-colors" />
                    </div>
                    <p className="text-xs sm:text-sm text-text-muted line-clamp-3 leading-relaxed">{repo.description || "No description provided."}</p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {repo.language && (
                      <span className="font-mono text-xs text-accent bg-accent/5 border border-accent/10 px-2 py-0.5 rounded">{repo.language}</span>
                    )}
                    <div className="flex items-center gap-3 text-xs text-text-muted">
                      <span>★ {repo.stargazers_count}</span>
                      <span>⌥ {repo.forks_count}</span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}

          <div className="flex justify-center mt-12">
            <a
              href="https://github.com/Dozy-2006"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 h-12 rounded-xl glass-panel border border-card-border hover:border-accent/40 text-foreground flex items-center justify-center gap-2 hover:bg-accent/5 transition-all text-sm font-semibold cursor-pointer"
            >
              <Github size={16} />
              Visit Full GitHub Profile
              <ArrowRight size={14} className="text-text-muted" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
