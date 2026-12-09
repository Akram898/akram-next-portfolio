import type { Metadata } from "next";
import Image from "next/image";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Reveal from "@/components/ax/Reveal";
import { aiWork, apps, caseNotes, earlierWork, education, experience, languages, moataz, sideProjects, toolbox } from "@/lib/moataz";
import SduiDemo from "./SduiDemo";
import "./moataz.css";

/* A standalone page for Moataz Akram, shared with employers as theakram.ai/moataz-portfolio.
   It has its own fonts, colours and header, so nothing on it reads as Ahmed's site. */

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--mz-display", display: "swap" });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--mz-text", display: "swap" });

const title = "Moataz Akram | Senior iOS Software Engineer";
const description =
  "Senior iOS engineer with 5+ years in Swift, SwiftUI and UIKit. iOS squad lead on NEO for Saudi National Bank, built Server-Driven UI for My Vodafone UK, and builds AI agents.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["Moataz Akram", "Senior iOS Engineer", "Swift", "SwiftUI", "UIKit", "Server-Driven UI", "iOS squad lead", "AI agents"],
  authors: [{ name: moataz.name, url: moataz.url }],
  alternates: { canonical: moataz.url },
  openGraph: { title, description, url: moataz.url, siteName: moataz.name, locale: "en_US", type: "profile" },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: moataz.url,
  mainEntity: {
    "@type": "Person",
    name: moataz.name,
    jobTitle: moataz.role,
    url: moataz.url,
    email: `mailto:${moataz.email}`,
    sameAs: [moataz.linkedin, moataz.github],
    knowsAbout: ["iOS development", "Swift", "SwiftUI", "UIKit", "Server-Driven UI", "MVVM", "Clean Architecture", "AI agents"],
    homeLocation: { "@type": "Place", name: moataz.location },
  },
};

const nav = [
  { href: "#apps", label: "Apps" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#ai", label: "AI" },
];

function Arrow() {
  return (
    <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" className="mz-arrow">
      <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function MoatazPortfolio() {
  return (
    <div className={`mz ${display.variable} ${text.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <header className="mz-top">
        <a href="#main-content" className="mz-brand">
          Moataz Akram
        </a>
        <nav aria-label="Sections" className="mz-nav">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href={moataz.cv} download className="mz-btn mz-btn-quiet">
          Download CV
        </a>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="mz-hero">
          <div className="mz-hero-copy">
            <div className="mz-id">
              <Image src="/moataz/moataz-akram.jpg" alt="Moataz Akram" width={56} height={56} priority className="mz-id-photo" />
              <div>
                <p className="mz-id-role">{moataz.role}</p>
                <p className="mz-id-place">{moataz.location}, open to relocation</p>
              </div>
            </div>
            <h1>
              I build native iOS apps at scale, and the <mark>frameworks behind them.</mark>
            </h1>
            <p className="mz-lede">
              Five years of native iOS in Swift, SwiftUI and UIKit, for banks and telecoms. Today I lead the iOS squad
              on NEO, Saudi National Bank&apos;s digital banking app. Before that I spent three and a half years on the
              My Vodafone apps for the UK, Spain and Egypt. I also build AI agents and work with AI coding tools.
            </p>
            <div className="mz-cta">
              <a href={`mailto:${moataz.email}`} className="mz-btn mz-btn-solid">
                Email me
              </a>
              <a href={moataz.cv} download className="mz-btn mz-btn-line">
                Download CV
              </a>
            </div>
            <div className="mz-cta">
              <a href={moataz.cvWord} download className="mz-link">
                CV in Word
              </a>
              <a href={moataz.linkedin} target="_blank" rel="noopener noreferrer" className="mz-link">
                LinkedIn <Arrow />
              </a>
              <a href={moataz.github} target="_blank" rel="noopener noreferrer" className="mz-link">
                GitHub <Arrow />
              </a>
            </div>
          </div>
          <SduiDemo />
        </section>

        <section id="apps" className="mz-section">
          <Reveal className="mz-head">
            <h2>Apps in production</h2>
            <p>Four apps I have shipped work in, all live on the App Store. Rating counts are from {moataz.storeFactsDate}.</p>
          </Reveal>
          <Reveal>
            <ul className="mz-apps">
              {apps.map((app) => (
                <li key={app.id}>
                  <Image src={app.icon} alt="" width={72} height={72} className="mz-app-icon" />
                  <div className="mz-app-main">
                    <h3>
                      {app.name} <span>{app.owner}</span>
                    </h3>
                    <p className="mz-app-meta">
                      {app.category} · {app.market} · {app.ratings}
                    </p>
                    <p className="mz-app-part">{app.part}</p>
                  </div>
                  <a href={app.store} target="_blank" rel="noopener noreferrer" className="mz-get" aria-label={`${app.name} on the App Store`}>
                    App Store <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="work" className="mz-section">
          <Reveal className="mz-head">
            <h2>Work worth asking me about</h2>
            <p>Six things from the last five years that I can walk you through in detail.</p>
          </Reveal>
          <div className="mz-notes">
            {caseNotes.map((note, i) => (
              <Reveal key={note.title} delay={(i % 2) * 0.08} className="mz-note">
                <p className="mz-note-where">{note.where}</p>
                <h3>{note.title}</h3>
                <p className="mz-note-body">{note.body}</p>
                <p className="mz-note-proof">{note.proof}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="mz-section">
          <Reveal className="mz-head">
            <h2>Experience</h2>
            <p>Trained as a civil engineer, retrained in mobile development in 2020, and shipping iOS since 2021.</p>
          </Reveal>
          <ol className="mz-timeline">
            {experience.map((job) => (
              <Reveal as="li" key={job.dates}>
                <p className="mz-when">{job.dates}</p>
                <div>
                  <h3>{job.title}</h3>
                  <p className="mz-company">{job.company}</p>
                  <ul>
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        <section id="projects" className="mz-section">
          <Reveal className="mz-head">
            <h2>Built on my own time</h2>
            <p>Client code stays private. These are public, so you can read how I write Swift.</p>
          </Reveal>
          {sideProjects.map((project) => (
            <Reveal key={project.name} className="mz-project">
              <div className="mz-project-copy">
                <p className="mz-project-year">{project.year}</p>
                <h3>{project.name}</h3>
                <p className="mz-project-summary">{project.summary}</p>
                <ul>
                  {project.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="mz-project-stack">{project.stack.join(" · ")}</p>
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="mz-link">
                  Read the code on GitHub <Arrow />
                </a>
              </div>
              <figure className="mz-code">
                <figcaption>{project.snippetLabel}</figcaption>
                <pre tabIndex={0}>
                  <code>{project.snippet}</code>
                </pre>
              </figure>
            </Reveal>
          ))}
          <Reveal className="mz-more">
            <div>
              <h3>Earlier</h3>
              <ul>
                {earlierWork.map((w) => (
                  <li key={w.name}>
                    <a href={w.repo} target="_blank" rel="noopener noreferrer">
                      {w.name}
                    </a>
                    <span>{w.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <section id="ai" className="mz-section">
          <Reveal className="mz-head">
            <h2>AI in my work</h2>
            <p>{aiWork.intro}</p>
          </Reveal>
          <Reveal className="mz-project">
            <div className="mz-project-copy">
              <p className="mz-project-year">{aiWork.year}</p>
              <h3>{aiWork.name}</h3>
              <p className="mz-project-summary">{aiWork.summary}</p>
              <ul>
                {aiWork.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mz-project-stack">{aiWork.stack.join(" · ")}</p>
              <a href={aiWork.href} target="_blank" rel="noopener noreferrer" className="mz-link">
                Read the write-up on LinkedIn <Arrow />
              </a>
            </div>
            <figure className="mz-code">
              <figcaption>{aiWork.snippetLabel}</figcaption>
              <pre tabIndex={0}>
                <code>{aiWork.snippet}</code>
              </pre>
            </figure>
          </Reveal>
        </section>

        <section id="toolbox" className="mz-section">
          <Reveal className="mz-head">
            <h2>Toolbox</h2>
            <p>What I work with, grouped by what it is for.</p>
          </Reveal>
          <Reveal>
            <dl className="mz-tools">
              {toolbox.map((t) => (
                <div key={t.group}>
                  <dt>{t.group}</dt>
                  <dd>{t.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="mz-edu">
            <div>
              <h3>Education</h3>
              <ul>
                {education.map((e) => (
                  <li key={e.what}>
                    <strong>{e.what}</strong>
                    <span>
                      {e.where}, {e.when}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Languages</h3>
              <ul>
                {languages.map((l) => (
                  <li key={l}>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="mz-contact">
          <h2>Hiring for iOS?</h2>
          <p>
            I am looking for a senior iOS role and I am open to relocation. Email is the fastest way to reach me.
          </p>
          <div className="mz-cta">
            <a href={`mailto:${moataz.email}`} className="mz-btn mz-btn-lime">
              {moataz.email}
            </a>
            <a href={moataz.cv} download className="mz-btn mz-btn-ghost">
              Download CV
            </a>
            <a href={moataz.cvWord} download className="mz-link">
              CV in Word
            </a>
            <a href={moataz.linkedin} target="_blank" rel="noopener noreferrer" className="mz-link">
              LinkedIn <Arrow />
            </a>
            <a href={moataz.github} target="_blank" rel="noopener noreferrer" className="mz-link">
              GitHub <Arrow />
            </a>
          </div>
        </section>
      </main>

      <footer className="mz-foot">
        <p>Moataz Akram, {moataz.role}</p>
        <p>Updated {moataz.storeFactsDate}</p>
      </footer>
    </div>
  );
}
