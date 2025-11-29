"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Project = {
  title: string;
  tagline: string;
  description: string;
  stat: string;
  href: string;
  accent: string;
};

type Principle = {
  badge: string;
  title: string;
  description: string;
};

type Client = {
  name: string;
  detail: string;
};

type Service = {
  title: string;
  description: string;
  items: string[];
};

const heroWords = [
  "ignite ambition",
  "craft digital worlds",
  "shape bold brands",
  "engineer momentum",
];

const projects: Project[] = [
  {
    title: "Nebula Shift",
    tagline: "Product Launch · SaaS",
    description:
      "Immersive go-to-market website with motion-led storytelling and conversion-first user journeys.",
    stat: "43% lift in qualified demos",
    href: "#contact",
    accent:
      "linear-gradient(135deg, rgba(99,102,241,0.6) 0%, rgba(14,165,233,0.28) 45%, rgba(23,23,45,0.7) 100%)",
  },
  {
    title: "Atlas Collective",
    tagline: "Brand System · Hospitality",
    description:
      "Unified visual language across web, signage, and guest touchpoints with localized booking flows.",
    stat: "2.8x time-on-site",
    href: "#contact",
    accent:
      "linear-gradient(160deg, rgba(236,72,153,0.55) 0%, rgba(249,115,22,0.35) 50%, rgba(20,20,38,0.85) 100%)",
  },
  {
    title: "Voyant Bio",
    tagline: "Platform · Health Tech",
    description:
      "Regulatory-grade product storytelling paired with modular content architecture for rapid updates.",
    stat: "Series B raise announced",
    href: "#contact",
    accent:
      "linear-gradient(150deg, rgba(34,197,94,0.55) 0%, rgba(56,189,248,0.35) 46%, rgba(17,24,39,0.82) 100%)",
  },
];

const principles: Principle[] = [
  {
    badge: "Rule 01",
    title: "Strategy Leads",
    description:
      "Every engagement begins with research sprints, modeling audience intent, and mapping the opportunity landscape before we touch pixels or code.",
  },
  {
    badge: "Rule 02",
    title: "Design With Emotion",
    description:
      "We choreograph motion, copy, and tone so each screen evokes a response, reinforcing why your brand exists and why it matters now.",
  },
  {
    badge: "Rule 03",
    title: "Engineering As Craft",
    description:
      "Performance budgets, accessibility, and maintainable architecture ensure the experience stays fast, usable, and simple to scale.",
  },
  {
    badge: "Rule 04",
    title: "Momentum After Launch",
    description:
      "We arm teams with measurement dashboards, content playbooks, and optimization cadences that keep growth compounding.",
  },
];

const clients: Client[] = [
  { name: "Oceanic Labs", detail: "Web3 identity platform" },
  { name: "WeScale", detail: "Global workspace network" },
  { name: "Selene Aviation", detail: "Private charter reinvented" },
  { name: "Northwind Films", detail: "Narrative production house" },
  { name: "ModernMD", detail: "Healthcare reimagined" },
  { name: "Halo Diagnostics", detail: "Clinical advanced imaging" },
  { name: "Stride Capital", detail: "Venture capital partner" },
  { name: "Helias", detail: "DTC wellness collective" },
];

const services: Service[] = [
  {
    title: "Brand Systems",
    description: "Positioning, visual narratives, flexible identity design.",
    items: ["Brand strategy", "Messaging architecture", "Design language"],
  },
  {
    title: "Experience Design",
    description: "Responsive web and product UX infused with storytelling.",
    items: ["Experience mapping", "UX/UI design", "Interactive prototyping"],
  },
  {
    title: "Engineering",
    description: "Future-proof buildouts with composable tech stacks.",
    items: ["Next.js engineering", "Headless CMS", "Performance optimization"],
  },
  {
    title: "Growth Enablement",
    description: "Sprints focused on analytics, experimentation, and scale.",
    items: ["Data instrumentation", "Experiment design", "Lifecycle automation"],
  },
];

export default function Home() {
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setActiveWord((index) => (index + 1) % heroWords.length),
      2400,
    );

    return () => clearInterval(interval);
  }, []);

  const splitProjects = useMemo(() => {
    const [first, ...rest] = projects;
    return {
      feature: first,
      secondary: rest,
    };
  }, []);

  return (
    <div className="relative isolate overflow-hidden pb-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[110vmax] w-[110vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.22),transparent_65%)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-30vmin] right-[-10vmin] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.32),transparent_70%)] blur-3xl" />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-10 sm:px-8">
        <Link
          href="#hero"
          className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.35em] uppercase text-zinc-400 transition hover:text-foreground"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-xs font-semibold">
            BZ
          </span>
          <span>Buzzworthy Studio</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium uppercase tracking-[0.28em] text-zinc-500 md:flex">
          <a href="#about" className="transition hover:text-foreground">
            Studio
          </a>
          <a href="#projects" className="transition hover:text-foreground">
            Work
          </a>
          <a href="#principles" className="transition hover:text-foreground">
            Principles
          </a>
          <a href="#services" className="transition hover:text-foreground">
            Services
          </a>
          <a href="#contact" className="transition hover:text-foreground">
            Contact
          </a>
        </nav>
        <Link
          href="#contact"
          className="hidden rounded-full border border-white/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-foreground transition hover:bg-white/10 md:inline-flex"
        >
          Start a project
        </Link>
      </header>

      <main className="relative z-[1]">
        <section
          id="hero"
          className="mx-auto flex min-h-[94vh] w-full max-w-6xl flex-col justify-center gap-12 px-6 pb-24 pt-20 sm:px-8"
        >
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.55em] text-zinc-400">
            <span>We</span>
            <div className="word-rotate h-10">
              <span key={heroWords[activeWord]}>{heroWords[activeWord]}</span>
            </div>
            <span>With You</span>
          </div>

          <div className="max-w-5xl">
            <h1 className="text-balance text-5xl font-semibold leading-[1.05] text-zinc-200 sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="block text-zinc-500">Creative</span>
              <span className="block text-accent">Web</span>
              <span className="block text-foreground">Studio</span>
            </h1>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-2xl text-pretty text-base text-zinc-300 sm:text-lg">
              We are an independent digital studio shaping expressive brand
              worlds and high-performing platforms for teams with audacious
              goals. Our process blends research, storytelling, and engineering
              craft to ship experiences that convert.
            </p>
            <div className="flex flex-col items-start gap-4 text-xs font-mono uppercase text-zinc-400">
              <span className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                Currently onboarding Q3 partners
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-sky-400" />
                Remote-first · NYC / Lisbon
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="#projects"
              className="relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.38em] text-foreground transition hover:border-white/30 hover:bg-white/10"
            >
              <span>Latest Launch</span>
              <svg
                width="48"
                height="12"
                viewBox="0 0 48 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-foreground"
              >
                <path
                  d="M1 6H42.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M37 1L42.5 6L37 11"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.48em] text-zinc-500">
              <span className="h-px w-16 bg-white/20" />
              <span>Scroll</span>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-24 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:px-8"
        >
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.42em] text-zinc-400">
              About
            </h2>
            <p className="text-3xl font-semibold leading-tight text-foreground">
              A multi-disciplinary team of strategists, designers, and
              technologists building digital ecosystems that convert curiosity
              into action.
            </p>
          </div>
          <div className="space-y-6 text-base text-zinc-300 sm:text-lg">
            <p>
              For over a decade, we have launched flagships for venture-backed
              startups, cultural institutions, and global brands. Each
              partnership is anchored in discovery: we translate complex
              offerings into intuitive narratives that inspire belief.
            </p>
            <p>
              From demand generation websites to headless commerce, our teams
              deliver modular systems that empower marketing and product teams
              to move faster with less friction.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">
              <Link
                href="#services"
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <span>Explore Services</span>
                <span aria-hidden>↗</span>
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <span>Meet the team</span>
                <span aria-hidden>↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 sm:px-8"
        >
          <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-[0.42em] text-zinc-400">
                Projects
              </h2>
              <h3 className="text-4xl font-semibold uppercase tracking-[0.2em] text-foreground">
                Recent work
              </h3>
            </div>
            <p className="max-w-xl text-sm text-zinc-400 md:text-right">
              Purpose-built, high-performing experiences anchored by measurable
              impact. Every engagement ships with a crystal-clear operating plan
              so teams can keep iterating once we hand over the keys.
            </p>
          </header>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="section-shell flex h-full flex-col justify-between overflow-hidden">
              <div className="relative overflow-hidden rounded-[22px] border border-white/15 bg-white/5 p-1">
                <div
                  className="h-64 rounded-[18px] bg-gradient-to-br"
                  style={{ background: splitProjects.feature.accent }}
                />
              </div>
              <div className="mt-8 space-y-6">
                <div className="text-xs font-mono uppercase tracking-[0.38em] text-zinc-400">
                  {splitProjects.feature.tagline}
                </div>
                <h4 className="text-3xl font-semibold text-foreground">
                  {splitProjects.feature.title}
                </h4>
                <p className="text-base text-zinc-300">
                  {splitProjects.feature.description}
                </p>
              </div>
              <footer className="mt-8 flex flex-wrap items-center justify-between gap-6 text-xs uppercase tracking-[0.38em] text-zinc-400">
                <span>{splitProjects.feature.stat}</span>
                <Link
                  href={splitProjects.feature.href}
                  className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-2 transition hover:border-white/30 hover:text-foreground"
                >
                  <span>Project inquiry</span>
                  <svg
                    width="32"
                    height="8"
                    viewBox="0 0 32 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="transition group-hover:translate-x-1"
                  >
                    <path
                      d="M1 4H27"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M24 1L27 4L24 7"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </footer>
            </article>

            <div className="grid gap-8">
              {splitProjects.secondary.map((project) => (
                <article
                  key={project.title}
                  className="section-shell flex flex-col gap-6"
                >
                  <div className="overflow-hidden rounded-[18px] border border-white/10 bg-white/5">
                    <div
                      className="h-44 bg-gradient-to-br"
                      style={{ background: project.accent }}
                    />
                  </div>
                  <div className="text-xs font-mono uppercase tracking-[0.38em] text-zinc-400">
                    {project.tagline}
                  </div>
                  <h4 className="text-2xl font-semibold text-foreground">
                    {project.title}
                  </h4>
                  <p className="text-sm text-zinc-300">{project.description}</p>
                  <footer className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.32em] text-zinc-400">
                    <span>{project.stat}</span>
                    <Link
                      href={project.href}
                      className="inline-flex items-center gap-2 hover:text-foreground"
                    >
                      <span>Schedule a call</span>
                      <span aria-hidden>↗</span>
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="principles"
          className="mx-auto w-full max-w-6xl px-6 pb-24 sm:px-8"
        >
          <div className="section-shell space-y-10">
            <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.42em] text-zinc-400">
                  Creative Ethos
                </h2>
                <h3 className="mt-3 text-4xl font-semibold uppercase tracking-[0.2em] text-foreground">
                  Rules we live by
                </h3>
              </div>
              <p className="max-w-xl text-sm text-zinc-400 md:text-right">
                Our principles keep every launch aligned to measurable outcomes
                and unforgettable storytelling.
              </p>
            </header>
            <div className="card-grid">
              {principles.map((principle) => (
                <article
                  key={principle.title}
                  className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/8"
                >
                  <span className="text-xs font-mono uppercase tracking-[0.38em] text-zinc-400">
                    {principle.badge}
                  </span>
                  <h4 className="text-2xl font-semibold text-foreground">
                    {principle.title}
                  </h4>
                  <p className="text-sm text-zinc-300">
                    {principle.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="clients"
          className="mx-auto w-full max-w-6xl px-6 pb-24 sm:px-8"
        >
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.42em] text-zinc-400">
                Partnerships
              </h2>
              <h3 className="text-4xl font-semibold uppercase tracking-[0.24em] text-foreground">
                Trusted by teams worldwide
              </h3>
              <p className="text-base text-zinc-300">
                We embed with leadership teams as long-term partners, guiding
                go-to-market, product, and marketing roadmaps to deliver compounding
                results.
              </p>
            </div>
            <div className="section-shell">
              <div className="grid gap-6 sm:grid-cols-2">
                {clients.map((client) => (
                  <div
                    key={client.name}
                    className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/8"
                  >
                    <span className="text-sm font-semibold uppercase tracking-[0.32em] text-zinc-300">
                      {client.name}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-[0.32em] text-zinc-500">
                      {client.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="services"
          className="mx-auto w-full max-w-6xl px-6 pb-24 sm:px-8"
        >
          <div className="section-shell space-y-10">
            <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-4">
                <h2 className="text-sm font-semibold uppercase tracking-[0.42em] text-zinc-400">
                  Capabilities
                </h2>
                <h3 className="text-4xl font-semibold uppercase tracking-[0.24em] text-foreground">
                  Full-stack partnership
                </h3>
              </div>
              <p className="max-w-xl text-sm text-zinc-400 lg:text-right">
                We translate complex ideas into performance-backed brand systems
                with modular design and code that supports rapid iteration.
              </p>
            </header>
            <div className="grid gap-6 lg:grid-cols-2">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="flex h-full flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/8"
                >
                  <header className="space-y-3">
                    <h4 className="text-2xl font-semibold text-foreground">
                      {service.title}
                    </h4>
                    <p className="text-sm text-zinc-300">{service.description}</p>
                  </header>
                  <ul className="flex flex-wrap gap-3 text-xs font-mono uppercase tracking-[0.28em] text-zinc-400">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/10 px-3 py-2"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="mx-auto w-full max-w-6xl px-6 pb-32 sm:px-8"
        >
          <div className="section-shell flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.42em] text-zinc-400">
                Collaborate
              </h2>
              <h3 className="text-4xl font-semibold uppercase tracking-[0.24em] text-foreground">
                Let&apos;s build what&apos;s next
              </h3>
              <p className="max-w-xl text-base text-zinc-300">
                Share your vision, timeline, and metrics for success. We&apos;ll
                design an engagement tailored to your velocity and resourcing.
              </p>
            </div>
            <div className="flex flex-col gap-4 text-xs font-mono uppercase text-zinc-400">
              <a
                href="mailto:hello@buzzworthy.studio"
                className="inline-flex items-center gap-2 text-foreground transition hover:text-accent"
              >
                hello@buzzworthy.studio
                <span aria-hidden>↗</span>
              </a>
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                Booking discovery calls for August
              </div>
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-sky-400" />
                Typical engagements start at 6 weeks
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 text-xs uppercase tracking-[0.35em] text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} Buzzworthy Studio</span>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#hero" className="hover:text-foreground">
              Back to top
            </a>
            <a href="https://vercel.com" className="hover:text-foreground">
              Powered by Vercel
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
