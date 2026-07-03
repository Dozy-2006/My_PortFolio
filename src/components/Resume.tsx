"use client";

import React from "react";
import { Download, CheckCircle, ExternalLink, Printer } from "lucide-react";
import { motion } from "framer-motion";

export default function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-24 px-6 relative bg-background border-t border-card-border overflow-hidden">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col">
            <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">09 / Document</span>
            <h2 className="text-3xl font-bold tracking-tight mt-2 font-sans">Curriculum Vitae</h2>
            <div className="w-12 h-1 bg-accent rounded-full mt-4" />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* ATS Friendly Badge */}
            <span className="px-3 py-1.5 rounded-xl font-mono text-[10px] bg-emerald-500/5 border border-emerald-500/15 text-emerald-500 font-bold flex items-center gap-1.5 select-none">
              <CheckCircle size={12} />
              ATS Friendly Structure
            </span>

            {/* Print Trigger */}
            <button
              onClick={handlePrint}
              className="px-4 h-9 rounded-xl glass-panel text-foreground flex items-center gap-2 hover:bg-foreground/5 transition-all text-xs font-semibold cursor-pointer"
            >
              <Printer size={14} />
              Print CV
            </button>

            {/* View PDF */}
            <a
              href="/Resume_FS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 h-9 rounded-xl bg-accent text-white flex items-center gap-2 hover:bg-accent/90 transition-all text-xs font-semibold cursor-pointer"
            >
              <Download size={14} />
              Download PDF
            </a>
          </div>
        </div>

        {/* Beautiful A4 styled Mock Resume sheet */}
        <motion.div
          id="resume-sheet"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-12 rounded-3xl glass-panel border border-card-border shadow-2xl relative bg-zinc-950/20 backdrop-blur-md"
        >
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-bl-full pointer-events-none" />

          {/* Header Row */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-card-border pb-8">
            <div>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">Prakash G</h3>
              <p className="text-accent font-mono text-sm font-bold tracking-wider mt-1 uppercase">Aspiring Backend Developer</p>
              
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-text-muted">
                <span>Phone: 824-897-1416</span>
                <span>Email: pp683095@gmail.com</span>
                <span>Location: Tiruchendur, TN</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-sm text-text-muted sm:text-right font-mono">
              <a href="https://github.com/Dozy-2006" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors flex items-center gap-1.5 justify-end">github/Dozy-2006 <ExternalLink size={12} /></a>
              <a href="https://www.linkedin.com/in/prakash562006" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors flex items-center gap-1.5 justify-end">linkedin.com/in/prakash562006 <ExternalLink size={12} /></a>
            </div>
          </div>

          {/* Resume Body */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-8">
            
            {/* Left Main details column (8 cols) */}
            <div className="md:col-span-8 flex flex-col gap-8">
              
              {/* Objective */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-widest text-foreground font-mono mb-3 border-b border-card-border pb-1">Career Objective</h4>
                <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                  I am a motivated Artificial Intelligence and Data Science undergraduate with hands-on experience in full-stack web development using Node.js, Express.js, HTML, CSS, SQL, MongoDB, and RESTful APIs. I have built academic projects involving backend development, database management, and problem-solving while strengthening my programming skills in Python. I am seeking a Full Stack Developer role where I can contribute to building scalable web applications while continuously expanding my technical expertise.
                </p>
              </div>

              {/* Mini Projects */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-widest text-foreground font-mono mb-3 border-b border-card-border pb-1">Academic Projects</h4>
                
                <div className="flex flex-col gap-6">
                  <div>
                    <h5 className="font-semibold text-foreground text-base">PharmOptima (Pharmacy ERP)</h5>
                    <ul className="mt-2.5 flex flex-col gap-1.5 pl-4 list-disc text-sm text-text-muted">
                      <li>Designed and created an intelligent pharmaceutical ERP system with PostgreSQL, OCR invoice extraction, and phonetic medicine search to streamline pharmacy operations.</li>
                      <li>Implemented XGBoost-based inventory prediction to optimize stock management, reduce medicine expiry losses, and improve operational efficiency.</li>
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-foreground text-base">Administrative Workflow Automation System (Intern)</h5>
                    <ul className="mt-2.5 flex flex-col gap-1.5 pl-4 list-disc text-sm text-text-muted">
                      <li>Designed and implemented a cloud-integrated administrative workflow automation system featuring real-time data validation, managerial task assignment, and role-based access control.</li>
                      <li>Integrated with Google Sheets API, regex-based verification, and automated database cleanup.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-widest text-foreground font-mono mb-3 border-b border-card-border pb-1">Academic Qualification</h4>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="flex justify-between items-start text-sm sm:text-base font-semibold">
                      <span className="text-foreground">National Engineering College, Kovilpatti</span>
                      <span className="text-accent font-mono">7.80 CGPA (till 5th sem)</span>
                    </div>
                    <p className="text-sm text-text-muted mt-1">B.Tech - Artificial Intelligence & Data Science</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-start text-sm sm:text-base font-semibold">
                      <span className="text-foreground">Kamlavati Senior Secondary School, Sahupuram</span>
                      <span className="text-text-muted font-mono">76.4% HSC</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Sidebar details column (4 cols) */}
            <div className="md:col-span-4 flex flex-col gap-8">
              
              {/* Technical skills */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-widest text-foreground font-mono mb-3 border-b border-card-border pb-1">Technical Skills</h4>
                <ul className="flex flex-col gap-2 text-sm text-text-muted">
                  <li><strong>Languages:</strong> Python, JavaScript, SQL</li>
                  <li><strong>Web Dev:</strong> HTML, CSS, Node.js, Express.js</li>
                  <li><strong>Databases:</strong> PostgreSQL, MongoDB, MySQL, Redis</li>
                  <li><strong>Core Concepts:</strong> Algorithms & Data Structures, Machine Learning, OpenCV</li>
                </ul>
              </div>

              {/* Soft skills */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-widest text-foreground font-mono mb-3 border-b border-card-border pb-1">Soft Skills</h4>
                <ul className="flex flex-col gap-1.5 text-sm text-text-muted pl-4 list-disc">
                  <li>Problem Solving</li>
                  <li>Team Collaboration</li>
                  <li>Time Management</li>
                  <li>Logical Reasoning</li>
                </ul>
              </div>

              {/* Certifications */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-widest text-foreground font-mono mb-3 border-b border-card-border pb-1">Certifications</h4>
                <ul className="flex flex-col gap-1.5 text-sm text-text-muted pl-4 list-disc">
                  <li>Internet of Things (NPTEL Elite)</li>
                  <li>Cloud Computing (NPTEL Elite)</li>
                  <li>SQL (NxtWave)</li>
                  <li>Node.js (NxtWave)</li>
                </ul>
              </div>

              {/* Languages */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-widest text-foreground font-mono mb-3 border-b border-card-border pb-1">Languages</h4>
                <ul className="flex flex-col gap-1 text-sm text-text-muted">
                  <li>English - Proficient</li>
                  <li>Tamil - Native</li>
                  <li>Telugu - Advanced</li>
                </ul>
              </div>

            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
