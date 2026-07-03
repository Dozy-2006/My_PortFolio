"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Certifications from "@/components/Certifications";
import GitHubShowcase from "@/components/GitHubShowcase";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import ScrollToTop from "@/components/ScrollToTop";
import LoadingScreen from "@/components/LoadingScreen";
import { motion } from "framer-motion";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <LoadingScreen onComplete={() => setLoading(false)} />
      
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col min-h-screen"
        >
          {/* Nav */}
          <Navbar />

          {/* Sections */}
          <main className="flex-1">
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Timeline />
            <Certifications />
            <GitHubShowcase />
            <Resume />
            <Contact />
          </main>

          {/* Footer */}
          <footer className="py-8 px-6 text-center border-t border-card-border bg-background text-[11px] text-text-muted font-mono select-none">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <span>© {new Date().getFullYear()} G. Prakash. All rights reserved.</span>
              <div className="flex items-center gap-4">
                <span>Built with Next.js, React & Tailwind CSS</span>
                <span>•</span>
                <a
                  href="https://github.com/Dozy-2006/PortFolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Source Code
                </a>
              </div>
            </div>
          </footer>

          {/* Scroll to Top */}
          <ScrollToTop />
        </motion.div>
      )}
    </>
  );
}
