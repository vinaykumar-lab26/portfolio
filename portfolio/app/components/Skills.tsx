"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Languages & Core",
    items: ["Java", "SQL", "JavaScript"],
  },
  {
    title: "Frameworks",
    items: ["Spring Boot", "Spring Framework", "Spring Cloud", "Hibernate"],
  },
  {
    title: "Data & APIs",
    items: ["Spring Data JPA", "RESTful Web Services", "SQL", "NoSQL"],
  },
  {
    title: "Testing & Quality",
    items: ["JUnit 5", "Mockito", "Integration Testing"],
  },
  {
    title: "Architecture",
    items: ["Microservices", "REST APIs", "PIAM Security", "SDLC"],
  },
  {
    title: "Tooling & AI",
    items: ["GitHub", "Claude", "ChatGPT", "Bolt"],
  },
];

const marquee = [
  "Java",
  "Spring Boot",
  "Microservices",
  "REST APIs",
  "Hibernate",
  "JPA",
  "JUnit",
  "Mockito",
  "PostgreSQL",
  "Git",
  "Agile",
  "AI Tools",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative px-6 md:px-10 py-32 border-t border-border/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="eyebrow mb-4">04 — Toolkit</div>
          <h2 className="font-serif text-5xl md:text-7xl tracking-tightest leading-none">
            What I reach
            <br />
            <span className="italic text-accent">for every day.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/40 rounded-2xl overflow-hidden border border-border/40">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-bg p-8 md:p-10 hover:bg-surface transition-colors duration-300"
            >
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="font-serif text-xl text-text-primary">
                  {group.title}
                </h3>
                <span className="font-mono text-xs text-text-muted">
                  0{i + 1}
                </span>
              </div>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-text-secondary flex items-center gap-3"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-24 relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />
        <div className="overflow-hidden whitespace-nowrap">
          <div className="marquee-track inline-flex gap-12 font-serif text-5xl md:text-7xl text-text-muted">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} className="inline-flex items-center gap-12">
                {m}
                <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
