"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setStatus("loading");

    try {
      // Construct mailto link
      const subject = encodeURIComponent(formData.subject || `Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}`
      );
      
      const mailtoUrl = `mailto:pp683095@gmail.com?subject=${subject}&body=${body}`;
      
      // Trigger mailto open
      window.location.href = mailtoUrl;

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      console.error("Mailto trigger failure", err);
      setStatus("error");
      setErrorMessage("Could not open email client automatically. Please copy the email address.");
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative bg-background border-t border-card-border overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Header */}
        <div className="flex flex-col mb-16">
          <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">10 / Inbox</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2 font-sans">Contact Me</h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Left Column: Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl glass-panel border border-card-border relative overflow-hidden bg-zinc-950/20">
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="text-xl font-bold tracking-tight">Let&apos;s build together</h3>
                <p className="mt-2.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                  Have an open role, an exciting project proposal, or just want to chat backend architecture and databases? Feel free to reach out. I reply within 24 hours.
                </p>
              </div>

              {/* Contact Information List */}
              <div className="flex flex-col gap-5">
                {[
                  { icon: Mail, title: "Email", value: "pp683095@gmail.com", href: "mailto:pp683095@gmail.com" },
                  { icon: Phone, title: "Phone", value: "+91 824-897-1416", href: "tel:+918248971416" },
                  { icon: MapPin, title: "Location", value: "Tiruchendur, Tamil Nadu, India", href: "#" },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 items-center text-xs sm:text-sm">
                    <div className="p-3 rounded-xl bg-accent/5 border border-accent/10 text-accent">
                      <item.icon size={16} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[10px] uppercase text-text-muted tracking-wider">{item.title}</h4>
                      {item.href === "#" ? (
                        <span className="text-foreground mt-0.5 block">{item.value}</span>
                      ) : (
                        <a href={item.href} className="text-foreground mt-0.5 hover:text-accent transition-colors block">{item.value}</a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Coordinates row */}
            <div className="mt-12 pt-6 border-t border-card-border flex items-center gap-6">
              <a
                href="https://github.com/Dozy-2006"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent transition-colors flex items-center gap-2 text-xs font-semibold"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/prakash562006"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent transition-colors flex items-center gap-2 text-xs font-semibold"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 p-8 rounded-3xl glass-panel border border-card-border bg-zinc-950/10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-mono text-[10px] text-text-muted uppercase tracking-wider font-semibold">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    disabled={status === "loading"}
                    className="w-full h-11 px-4 rounded-xl bg-background/50 border border-card-border text-foreground text-xs focus:border-accent focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-mono text-[10px] text-text-muted uppercase tracking-wider font-semibold">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status === "loading"}
                    className="w-full h-11 px-4 rounded-xl bg-background/50 border border-card-border text-foreground text-xs focus:border-accent focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Row 2: Subject */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="font-mono text-[10px] text-text-muted uppercase tracking-wider font-semibold">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={status === "loading"}
                  className="w-full h-11 px-4 rounded-xl bg-background/50 border border-card-border text-foreground text-xs focus:border-accent focus:outline-none transition-colors"
                  placeholder="Collaboration proposal"
                />
              </div>

              {/* Row 3: Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-mono text-[10px] text-text-muted uppercase tracking-wider font-semibold">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={status === "loading"}
                  className="w-full p-4 rounded-xl bg-background/50 border border-card-border text-foreground text-xs focus:border-accent focus:outline-none transition-colors resize-none"
                  placeholder="Hey Prakash, let's talk about..."
                />
              </div>

              {/* Action Buttons & Feedback Banner */}
              <div className="mt-2 flex flex-col gap-4">

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full sm:w-auto self-start px-6 h-12 rounded-xl bg-accent text-white flex items-center justify-center gap-2 hover:bg-accent/90 disabled:bg-accent/50 transition-colors shadow-lg shadow-accent/20 text-xs font-semibold cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Submit Message
                    </>
                  )}
                </button>

                {/* Feedback Alerts */}
                {status === "success" && (
                  <div className="p-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-500 flex items-center gap-2.5 text-xs">
                    <CheckCircle size={16} />
                    <span>Your message has been sent successfully. I will get back to you soon!</span>
                  </div>
                )}

                {status === "error" && (
                  <div className="p-3.5 rounded-xl border border-red-500/20 bg-red-500/5 text-red-500 flex items-center gap-2.5 text-xs">
                    <AlertCircle size={16} />
                    <span>{errorMessage}</span>
                  </div>
                )}

              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
