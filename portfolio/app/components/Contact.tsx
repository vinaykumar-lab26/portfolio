"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, MapPin, ArrowUpRight } from "lucide-react";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "vinaykumar.thoutam6@gmail.com",
    href: "mailto:vinaykumar.thoutam6@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9063965390",
    href: "tel:+919063965390",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "vinaykumar-thoutam",
    href: "https://www.linkedin.com/in/vinaykumar-thoutam-06b450283/",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Hyderabad, India",
    href: null,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative px-6 md:px-10 py-32 border-t border-border/40 overflow-hidden"
    >
      {/* Atmospheric glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="eyebrow mb-6">05 — Get in touch</div>
          <h2 className="font-serif text-6xl md:text-9xl tracking-tightest leading-[0.9] mb-8">
            Let&apos;s build
            <br />
            <span className="italic text-accent accent-glow">
              something solid.
            </span>
          </h2>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            I&apos;m open to backend and full-stack roles where I can ship real
            systems alongside thoughtful teammates. If that sounds like you,
            I&apos;d love to talk.
          </p>

          <a
            href="mailto:vinaykumar.thoutam6@gmail.com"
            className="group inline-flex items-center gap-3 bg-accent text-bg font-medium text-lg px-8 py-4 rounded-full hover:bg-accent-bright transition-all"
          >
            Send me an email
            <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border/40 rounded-2xl overflow-hidden border border-border/40 mt-20 text-left"
        >
          {channels.map((c) => {
            const Icon = c.icon;
            const inner = (
              <div className="bg-bg hover:bg-surface transition-colors p-6 h-full group">
                <Icon className="w-5 h-5 text-accent mb-4" />
                <div className="font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
                  {c.label}
                </div>
                <div className="text-text-primary text-sm break-words group-hover:text-accent transition-colors">
                  {c.value}
                </div>
              </div>
            );
            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="block"
              >
                {inner}
              </a>
            ) : (
              <div key={c.label}>{inner}</div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
