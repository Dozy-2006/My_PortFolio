"use client";

import React, { useState, useEffect } from "react";
import { Mail, ArrowRight, FileText } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { motion } from "framer-motion";

const titles = [
  "Backend Developer",
  "Full Stack Developer",
  "AI & Data Science Student",
  "REST API Designer",
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = titles[titleIndex];
    const typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && currentText === fullText) {
      // Pause before starting deletion
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      }, 100);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? fullText.substring(0, currentText.length - 1)
            : fullText.substring(0, currentText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden bg-grid-pattern"
    >
      {/* Animated subtle blue gradient overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[120px] dark:bg-accent/10 opacity-70 animate-pulse duration-5000" />
        <div className="absolute bottom-1/4 left-1/3 -translate-y-1/2 w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-[100px] dark:bg-blue-500/5 opacity-50" />
      </div>

      <div className="max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center z-10 relative">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border border-accent/15 bg-accent/5 text-accent"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          <span>Open for new opportunities</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-sans"
        >
          G. Prakash
        </motion.h1>

        {/* Typing Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-10 mt-3 text-xl sm:text-2xl font-mono text-accent font-bold"
        >
          <span className="typing-cursor">{currentText}</span>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 text-base sm:text-lg text-text-muted max-w-2xl leading-relaxed font-sans"
        >
          I build scalable backend systems, RESTful APIs, intelligent software solutions, and AI-powered applications that solve real-world problems using clean architecture and efficient engineering.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto"
        >
          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, "projects")}
            className="w-full sm:w-auto px-6 h-12 rounded-xl bg-accent text-white flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20 text-sm font-semibold cursor-pointer"
          >
            View Projects
            <ArrowRight size={16} />
          </a>

          <a
            href="#resume"
            onClick={(e) => scrollToSection(e, "resume")}
            className="w-full sm:w-auto px-6 h-12 rounded-xl glass-panel text-foreground flex items-center justify-center gap-2 hover:bg-foreground/5 transition-all text-sm font-semibold cursor-pointer"
          >
            <FileText size={16} />
            Read Resume
          </a>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="w-full sm:w-auto px-6 h-12 rounded-xl border border-dashed border-card-border hover:border-accent/40 text-foreground flex items-center justify-center hover:bg-accent/5 transition-all text-sm font-semibold cursor-pointer"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex items-center gap-6"
        >
          <a
            href="https://github.com/Dozy-2006"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-foreground transition-colors"
            aria-label="GitHub Profile"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/prakash562006"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-foreground transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:pp683095@gmail.com"
            className="text-text-muted hover:text-foreground transition-colors"
            aria-label="Email Address"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
