"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative px-6 md:px-10 py-32 border-t border-border/40"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="eyebrow mb-4">01 — About</div>
          <h2 className="font-serif text-5xl md:text-7xl tracking-tightest leading-none">
            Backend by craft,
            <br />
            <span className="italic text-text-secondary">curious by nature.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-7 space-y-6 text-lg text-text-secondary leading-relaxed"
          >
            <p>
              I&apos;m a Java software engineer based in Hyderabad with a
              specialty in building the quiet, reliable systems that companies
              run on — the kind of services that handle thousands of requests
              without anyone noticing they&apos;re there.
            </p>
            <p>
              For the past two years at{" "}
              <span className="text-text-primary">Splan Inc</span>, I&apos;ve
              been deep in the world of physical identity and access management
              (PIAM) — designing secure REST APIs, modeling visitor and
              contractor workflows, and making sure the data flowing between
              front-end and backend stays compliant and fast.
            </p>
            <p>
              Before that, I cut my teeth at Macroserv building reservation and
              hospitality systems with Spring Boot, Hibernate, and a healthy
              respect for SQL.
            </p>
            <p>
              Lately I&apos;m most excited about{" "}
              <span className="text-accent">
                pairing AI tools with traditional engineering
              </span>{" "}
              — using Claude, ChatGPT, and Bolt to debug faster, write tighter
              tests, and surface security insights I&apos;d miss alone. It feels
              like a real shift, and I want to be part of building it well.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="md:col-span-5 md:pl-10 md:border-l border-border/60"
          >
            <div className="space-y-8">
              <div>
                <div className="eyebrow mb-3">Currently</div>
                <p className="text-text-primary">
                  Software Engineer at Splan Inc
                </p>
                <p className="text-text-muted text-sm font-mono mt-1">
                  Hyderabad · 2023 — Present
                </p>
              </div>
              <div>
                <div className="eyebrow mb-3">Education</div>
                <p className="text-text-primary">
                  B.Tech, Civil Engineering
                </p>
                <p className="text-text-muted text-sm font-mono mt-1">
                  Aurora Engineering College, Warangal
                </p>
              </div>
              <div>
                <div className="eyebrow mb-3">Languages</div>
                <p className="text-text-primary">English · Telugu</p>
              </div>
              <div>
                <div className="eyebrow mb-3">Open to</div>
                <p className="text-text-primary">
                  Backend / Full-stack roles · Remote or Hyderabad
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
