"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-bg/70 border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-serif text-xl tracking-tightest hover:text-accent transition-colors"
        >
          Vinay<span className="text-accent">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link-underline hover:text-text-primary transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="mailto:vinaykumar.thoutam6@gmail.com"
          className="hidden md:inline-flex items-center gap-2 border border-border hover:border-accent hover:text-accent text-sm px-4 py-2 rounded-full transition-all"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Available for work
        </a>
      </div>
    </nav>
  );
}
