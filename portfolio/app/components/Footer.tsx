"use client";

export default function Footer() {
  return (
    <footer className="relative px-6 md:px-10 py-10 border-t border-border/40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-text-muted">
        <div className="font-mono">
          © {new Date().getFullYear()} Vinay Kumar Thoutam — Built with Next.js
        </div>
        <div className="flex items-center gap-6 font-mono">
          <a
            href="https://www.linkedin.com/in/vinaykumar-thoutam-06b450283/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:vinaykumar.thoutam6@gmail.com"
            className="hover:text-accent transition-colors"
          >
            Email
          </a>
          <a href="#top" className="hover:text-accent transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
