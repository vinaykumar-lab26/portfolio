"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-10 pt-32 pb-20 overflow-hidden"
    >
      {/* Decorative gradient orb */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-8 text-text-secondary"
        >
          <span className="eyebrow">Portfolio / 2026</span>
          <span className="h-px w-12 bg-border" />
          <span className="flex items-center gap-2 text-sm font-mono">
            <MapPin className="w-3.5 h-3.5" /> Hyderabad, India
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[clamp(3.5rem,11vw,10rem)] leading-[0.92] tracking-tightest mb-2"
        >
          Vinay Kumar
          <br />
          <span className="italic text-accent accent-glow">Thoutam</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mt-10"
        >
          <p className="text-text-secondary text-lg md:text-xl leading-relaxed">
            Software Engineer crafting{" "}
            <span className="text-text-primary">scalable backend systems</span>{" "}
            with Java, Spring Boot, and microservices. Currently shipping
            secure APIs for visitor management and{" "}
            <span className="text-text-primary">PIAM platforms</span> at Splan,
            with 4+ years of turning complex requirements into production-grade
            services.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap gap-4 mt-12"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 bg-accent text-bg font-medium px-6 py-3 rounded-full hover:bg-accent-bright transition-all"
          >
            Get in touch
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 border border-border hover:border-accent text-text-primary px-6 py-3 rounded-full transition-all"
          >
            View work
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-10 border-t border-border/60"
        >
          {[
            { v: "4+", l: "Years building backends" },
            { v: "2", l: "Companies shipped at" },
            { v: "20+", l: "REST APIs designed" },
            { v: "AI", l: "Tools in workflow" },
          ].map((s, i) => (
            <div key={i}>
              <div className="font-serif text-4xl md:text-5xl text-accent">
                {s.v}
              </div>
              <div className="text-text-secondary text-sm mt-2 font-mono uppercase tracking-wider">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted text-xs font-mono uppercase tracking-widest hidden md:block">
        Scroll ↓
      </div>
    </section>
  );
}
