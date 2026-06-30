"use client";

import { useEffect, useState } from "react";

const NAV = ["About", "Skills", "Projects", "Journey", "Contact"];

const SKILLS = [
  { name: "HTML5 & CSS3", tag: "core" },
  { name: "JavaScript (ES6+)", tag: "core" },
  { name: "React.js", tag: "framework" },
  { name: "Next.js", tag: "framework" },
  { name: "Tailwind CSS", tag: "styling" },
  { name: "Responsive Design", tag: "craft" },
  { name: "REST APIs", tag: "integration" },
  { name: "Git & GitHub", tag: "tooling" },
  { name: "Basic SQL", tag: "data" },
  { name: "Basic Python", tag: "scripting" },
];

const PROJECTS = [
  {
    title: "Portfolio Website",
    stack: "HTML, CSS, JavaScript, Next.js",
    desc: "A fully responsive personal site with smooth-scroll navigation and motion-driven sections, built to showcase work cleanly on any screen size.",
    points: [
      "Smooth scrolling & CSS animations",
      "Mobile-first responsive layout",
    ],
  },
  {
    title: "Netflix Dashboard Clone",
    stack: "React.js, Component Architecture",
    desc: "A streaming-platform dashboard rebuilt in React with a component-driven structure, mirroring real-world production UI patterns.",
    points: [
      "Reusable, composable components",
      "Responsive across breakpoints",
    ],
  },
  {
    title: "Traveler Planner Website",
    stack: "JavaScript, Tailwind CSS, Next.js",
    desc: "An interactive trip-planning interface focused on intuitive navigation and a clean, distraction-free layout.",
    points: ["Dynamic, JS-driven interactions", "Tailwind-based responsive UI"],
  },
];

const JOURNEY = [
  {
    label: "Foundation",
    body: "Completed a BS in Computer Science, building a solid base in programming logic, data structures, and web fundamentals.",
  },
  {
    label: "Self-directed practice",
    body: "Learned modern front-end tooling outside the classroom — React, Next.js, and Tailwind — through documentation, courses, and building real projects.",
  },
  {
    label: "Applied learning",
    body: "Turned theory into three shipped projects, using Git and GitHub throughout to track progress and showcase code publicly.",
  },
  {
    label: "Now",
    body: "Refining UI/UX instincts and looking for a junior frontend role or internship to grow inside a real product team.",
  },
];

function useTypewriter(lines: string[], speed = 28, pause = 1400) {
  const [text, setText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIndex >= lines.length) {
      setDone(true);
      return;
    }
    const full = lines[lineIndex];
    if (text.length < full.length) {
      const t = setTimeout(
        () => setText(full.slice(0, text.length + 1)),
        speed,
      );
      return () => clearTimeout(t);
    }
    const p = setTimeout(() => {
      setLineIndex((i) => i + 1);
      setText("");
    }, pause);
    return () => clearTimeout(p);
  }, [text, lineIndex, lines, speed, pause]);

  return {
    current: lines.slice(0, lineIndex).concat(done ? [] : [text]),
    done,
  };
}

export default function Home() {
  const { current } = useTypewriter([
    "const developer = {",
    "  name: 'Rashid Khan',",
    "  role: 'Frontend Developer',",
    "  stack: ['React', 'Next.js', 'Tailwind'],",
    "  status: 'open to internships',",
    "};",
  ]);

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
      {/* NAV */}
      <header className="sticky top-0 z-20 -mx-6 mb-10 border-b border-white/[0.06] bg-ink/70 px-6 py-4 backdrop-blur-md md:-mx-10 md:px-10">
        <nav className="flex items-center justify-between">
          <a
            href="#top"
            className="font-display text-sm font-bold tracking-wide text-white"
          >
            Rashid khan<span className="text-teal">.</span>
          </a>
          <ul className="hidden gap-8 text-sm text-mute md:flex">
            {NAV.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="transition hover:text-teal"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="mailto:rashid.khan1.dev@gmail.com"
            className="glass rounded-full px-4 py-1.5 font-mono text-xs text-teal transition hover:border-teal/40 hover:text-white"
          >
            Hire Me
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="top"
        className="grid items-center gap-12 py-10 md:grid-cols-[1.1fr_1fr] md:py-20"
      >
        <div className="fade-up">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-teal">
            frontend developer · open to work
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.1] text-white md:text-5xl">
            Building interfaces that feel as good as they look.
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mute">
            I'm Rashid — a Computer Science graduate from Mianwali who turns
            clean design into responsive, production-ready front-ends with
            React, Next.js, and Tailwind CSS.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-teal-dim"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="glass rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/30"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* SIGNATURE TERMINAL CARD */}
        <div className="glass-strong fade-up rounded-2xl p-1 shadow-[0_0_60px_-15px_rgba(94,234,212,0.25)]">
          <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
            <span className="ml-3 font-mono text-[11px] text-mute">
              profile.ts
            </span>
          </div>
          <pre className="min-h-[180px] overflow-x-auto px-5 py-6 font-mono text-[13px] leading-7 text-white/90">
            {current.map((line, i) => (
              <div
                key={i}
                className={i === current.length - 1 ? "cursor-blink" : ""}
              >
                <span className="text-indigo">{line}</span>
              </div>
            ))}
          </pre>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-t border-white/[0.06] py-16">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal">
          About
        </p>
        <div className="grid gap-10 md:grid-cols-2">
          <h2 className="font-display text-2xl font-bold leading-snug text-white md:text-3xl">
            A fresh-graduate developer focused on responsive, accessible UI.
          </h2>
          <p className="text-[15px] leading-relaxed text-mute">
            I hold a BS in Computer Science and spend my time outside the
            classroom building things — practicing layout systems, component
            architecture, and modern styling with Tailwind. I care about code
            that's easy to read as much as interfaces that are easy to use, and
            I'm quick to pick up new tools when a project calls for them.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["Fast learner", "Picks up new stacks quickly"],
            ["Team player", "Collaborates well in group settings"],
            ["Problem solver", "Breaks down tricky UI bugs"],
            ["Detail-oriented", "Sweats pixel-level polish"],
          ].map(([title, sub]) => (
            <div key={title} className="glass rounded-xl p-4">
              <p className="font-display text-sm font-bold text-white">
                {title}
              </p>
              <p className="mt-1 text-xs text-mute">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="border-t border-white/[0.06] py-16">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal">
          Skills
        </p>
        <h2 className="mb-8 font-display text-2xl font-bold text-white md:text-3xl">
          Tools I reach for daily.
        </h2>
        <div className="flex flex-wrap gap-3">
          {SKILLS.map((s) => (
            <div
              key={s.name}
              className="glass group flex items-center gap-2 rounded-full px-4 py-2 transition hover:border-teal/40"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              <span className="text-sm text-white/90">{s.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="border-t border-white/[0.06] py-16">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal">
          Projects
        </p>
        <h2 className="mb-10 font-display text-2xl font-bold text-white md:text-3xl">
          Things I've built while learning.
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              className="glass flex flex-col rounded-2xl p-6 transition hover:border-teal/30 hover:bg-white/[0.05]"
            >
              <h3 className="font-display text-lg font-bold text-white">
                {p.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-teal">{p.stack}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-mute">
                {p.desc}
              </p>
              <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-xs text-white/70">
                    <span className="mt-0.5 text-teal">▸</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* JOURNEY / SELF-LEARNING */}
      <section id="journey" className="border-t border-white/[0.06] py-16">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal">
          Journey
        </p>
        <h2 className="mb-10 font-display text-2xl font-bold text-white md:text-3xl">
          How I got here — mostly self-taught.
        </h2>
        <div className="relative space-y-8 border-l border-white/[0.1] pl-8">
          {JOURNEY.map((j) => (
            <div key={j.label} className="relative">
              <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full border-2 border-teal bg-ink" />
              <p className="font-display text-sm font-bold text-teal">
                {j.label}
              </p>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-mute">
                {j.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-white/10 py-24">
        <div className="glass-strong mx-auto max-w-6xl rounded-3xl px-8 py-16 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-teal">
            Contact Me
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white md:text-6xl">
            Let's Build Something
            <span className="block text-teal">Amazing Together.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-mute leading-8">
            I'm currently looking for Frontend Developer internships and Junior
            Developer opportunities. Whether you have a project, an idea, or
            just want to connect, I'd love to hear from you.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=rashid.khan1.dev@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-teal px-7 py-4"
            >
              📧 Email Me
            </a>

            <a
              href="https://drive.google.com/uc?export=download&id=1pEXDc7LZiS37N1c_bgJ_UX22FXrRZohO"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-xl px-7 py-4 text-white transition-all duration-300 hover:border-teal hover:text-teal"
            >
              📄 Download CV
            </a>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <div className="glass rounded-2xl p-6">
              <h4 className="text-lg font-semibold text-white">📧 Email</h4>

              <a
                href="mailto:rashid.khan1.dev@gmail.com"
                className="mt-3 block text-mute hover:text-teal"
              >
                rashid.khan1.dev@gmail.com
              </a>
            </div>

            <div className="glass rounded-2xl p-6">
              <h4 className="text-lg font-semibold text-white">📱 Phone</h4>

              <a
                href="tel:+923359268647"
                className="mt-3 block text-mute hover:text-teal"
              >
                +92 335 9268647
              </a>
            </div>

            <div className="glass rounded-2xl p-6">
              <h4 className="text-lg font-semibold text-white">📍 Location</h4>

              <p className="mt-3 text-mute">Islamabad / Rawalpindi, Pakistan</p>
            </div>
          </div>

          <div className="mt-12 flex justify-center gap-8 text-2xl">
            <a
              href="https://github.com/rashii007"
              target="_blank"
              className="text-white transition hover:scale-125 hover:text-teal"
            >
              <i className="fab fa-github"></i>
            </a>

            <a
              href="https://linkedin.com/in/rashid-khan-8643b3380"
              target="_blank"
              className="text-white transition hover:scale-125 hover:text-teal"
            >
              <i className="fab fa-linkedin"></i>
            </a>

            <a
              href="mailto:rashid.khan1.dev@gmail.com"
              className="text-white transition hover:scale-125 hover:text-teal"
            >
              <i className="fas fa-envelope"></i>
            </a>
          </div>

          <div className="mt-16 border-t border-white/10 pt-8">
            <p className="text-sm text-mute">
              © {new Date().getFullYear()} Rashid Khan. All Rights Reserved.
            </p>

            <p className="mt-2 text-xs text-mute">
              Designed & Developed with ❤️ using React, Tailwind CSS & Framer
              Motion.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-8 text-center text-xs text-mute">
        © {new Date().getFullYear()} Rashid Khan. Built with Next.js & Tailwind
        CSS.
      </footer>
    </main>
  );
}
