"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const jobs = [
  {
    company: "Splan Inc",
    role: "Software Engineer",
    location: "Hyderabad, India",
    period: "Aug 2023 — Present",
    current: true,
    summary:
      "Building backend systems for visitor management and PIAM (Physical Identity & Access Management) at scale.",
    bullets: [
      "Architected and maintained robust Java backends for visitor, residential, contractor/vendor, and PIAM campaign management — secure, scalable, and high-performance.",
      "Designed REST APIs aligned with PIAM security standards, enabling reliable data exchange between frontend and backend services.",
      "Integrated AI tools (Claude, ChatGPT, Bolt) into daily workflow to optimize code quality, parse logs, surface exceptions, and strengthen security insights.",
      "Wrote comprehensive unit and integration tests under agile sprints and dot-release cadence — keeping reliability tight and shipping predictable.",
    ],
    stack: ["Java", "Spring Boot", "Spring Data JPA", "REST", "Microservices", "JUnit 5", "Mockito"],
  },
  {
    company: "Macroserv Techno Solutions",
    role: "Java Developer",
    location: "Bangalore, India",
    period: "Jul 2021 — Jul 2023",
    current: false,
    summary:
      "Built reservation and hospitality platform features end-to-end on a Spring Boot + Hibernate stack.",
    bullets: [
      "Designed and shipped scalable REST APIs powering search, reservation, and cancellation flows — keeping data processing efficient and UX seamless.",
      "Built database interactions with Hibernate and SQL: hotel/room updates, employee account approvals, and monthly occupancy reports for admins.",
      "Hardened backend transactions and tuned performance using Java frameworks and disciplined query design.",
    ],
    stack: ["Java", "Spring Boot", "Hibernate", "SQL", "REST"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative px-6 md:px-10 py-32 border-t border-border/40"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="eyebrow mb-4">02 — Experience</div>
          <h2 className="font-serif text-5xl md:text-7xl tracking-tightest leading-none">
            Where I&apos;ve
            <br />
            <span className="italic text-accent">shipped.</span>
          </h2>
        </motion.div>

        <div className="space-y-20 md:space-y-24">
          {jobs.map((job, i) => (
            <motion.article
              key={job.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="grid md:grid-cols-12 gap-8 md:gap-12 group"
            >
              <div className="md:col-span-4">
                <div className="font-mono text-xs text-text-muted uppercase tracking-widest mb-3">
                  {job.period}
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-text-primary leading-tight">
                  {job.company}
                </h3>
                <div className="text-text-secondary mt-2">{job.location}</div>
                {job.current && (
                  <div className="inline-flex items-center gap-2 mt-4 text-xs font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Currently here
                  </div>
                )}
              </div>

              <div className="md:col-span-8 md:border-l border-border/60 md:pl-12">
                <div className="text-accent font-mono text-xs uppercase tracking-widest mb-2">
                  {job.role}
                </div>
                <p className="text-xl md:text-2xl font-serif italic text-text-primary leading-snug mb-6">
                  {job.summary}
                </p>

                <ul className="space-y-3 text-text-secondary mb-8">
                  {job.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 leading-relaxed">
                      <span className="text-accent shrink-0 mt-2">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <span
                      key={s}
                      className="text-xs font-mono px-3 py-1.5 rounded-full bg-elevated border border-border text-text-secondary"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
