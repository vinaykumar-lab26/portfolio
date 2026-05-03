"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Lock, Hotel, Users, Sparkles } from "lucide-react";

const projects = [
  {
    icon: Lock,
    title: "PIAM Campaign Engine",
    subtitle: "Splan · Production",
    description:
      "Backend services powering physical identity and access management campaigns — onboarding, credential lifecycle, and audit-ready APIs that meet enterprise PIAM security standards.",
    tags: ["Spring Boot", "REST", "PostgreSQL", "Security"],
    accent: "from-amber-500/20 to-transparent",
  },
  {
    icon: Users,
    title: "Visitor & Vendor Platform",
    subtitle: "Splan · Production",
    description:
      "Java backend handling visitor, residential, and contractor/vendor flows — high-throughput endpoints, role-based access, and clean integration boundaries with the frontend.",
    tags: ["Microservices", "JPA", "JUnit 5", "Mockito"],
    accent: "from-orange-500/20 to-transparent",
  },
  {
    icon: Hotel,
    title: "Hotel Reservation System",
    subtitle: "Macroserv · Shipped",
    description:
      "End-to-end reservation platform: search, booking, cancellation, room inventory, and admin reports for monthly occupancy. Built for reliability under load.",
    tags: ["Spring Boot", "Hibernate", "SQL", "REST"],
    accent: "from-rose-500/15 to-transparent",
  },
  {
    icon: Sparkles,
    title: "AI-Augmented Engineering",
    subtitle: "Workflow · Ongoing",
    description:
      "Embedded LLM tooling (Claude, ChatGPT, Bolt) into the dev loop — log triage, exception clustering, test scaffolding, and security review. Faster shipping, fewer regressions.",
    tags: ["Claude", "ChatGPT", "Prompting", "DevX"],
    accent: "from-emerald-500/15 to-transparent",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative px-6 md:px-10 py-32 border-t border-border/40"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <div className="eyebrow mb-4">03 — Selected work</div>
            <h2 className="font-serif text-5xl md:text-7xl tracking-tightest leading-none">
              Projects &
              <br />
              <span className="italic text-accent">systems built.</span>
            </h2>
          </div>
          <p className="text-text-secondary max-w-sm">
            A snapshot of what I&apos;ve shipped — production backends, internal
            platforms, and the workflow experiments that keep things sharp.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 md:p-10 hover:border-accent/50 transition-all duration-500`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-12 h-12 rounded-xl bg-elevated border border-border flex items-center justify-center text-accent group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-text-muted group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                  </div>

                  <div className="font-mono text-xs uppercase tracking-widest text-text-muted mb-3">
                    {p.subtitle}
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl tracking-tightest mb-4 text-text-primary">
                    {p.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed mb-8">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-3 py-1.5 rounded-full bg-bg/50 border border-border text-text-secondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
