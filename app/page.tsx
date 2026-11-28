import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Reveal from "./components/Reveal";
import CopyEmail from "./components/CopyEmail";
import Year from "./components/Year";
import Typed from "./components/Typed";
import CountUp from "./components/CountUp";
import HeroArt from "./components/HeroArt";
import Marquee from "./components/Marquee";
import ScrollProgress from "./components/ScrollProgress";
import NeuralBg from "./components/NeuralBg";
import Magnetic from "./components/Magnetic";
import Title from "./components/Title";
import { site, projects, research, skillGroups, experience, facts, education, highlights, focusPhrases } from "./data";
import type { CSSProperties } from "react";

const stagger = (i: number) => ({ "--i": i } as CSSProperties);
const allTech = skillGroups.flatMap((g) => g.items);
const Arrow = () => <span aria-hidden="true">↗</span>;
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav cv={site.cvDownload} view={site.cv} />
      <Reveal />
      <Magnetic />
      <main id="main">
        {/* ---------------- HERO ---------------- */}
        <section id="home" className="hero-shell">
          <NeuralBg />
          <div className="hero wrap">
            <div className="hero-copy">
              <div className="eyebrow"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
              <p className="hello">Hello, I&apos;m</p>
              <h1>Abida <span>Afrin.</span></h1>
              <h2>Full Stack Developer <span className="separator">/</span> AI &amp; ML Researcher</h2>
              <p className="typed-line" aria-label={"Focus: " + focusPhrases.join(", ")}>Focused on <Typed phrases={focusPhrases} /></p>
              <p className="hero-text">{site.tagline}</p>
              <div className="hero-buttons">
                <a className="primary magnetic" href="#projects">Explore my work <Arrow /></a>
                <a className="secondary magnetic" href="#contact">Get in touch <Arrow /></a>
              </div>
              <div className="hero-social">
                <a href={site.github} target="_blank" rel="noreferrer noopener">GitHub <Arrow /><NewTab /></a>
                <a href={site.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn <Arrow /><NewTab /></a>
                <a href={site.scholar} target="_blank" rel="noreferrer noopener">Scholar <Arrow /><NewTab /></a>
                <a href={site.cvDownload} download="Abida_Afrin_CV.pdf">Resume ↓</a>
              </div>
            </div>
            <HeroArt />
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About"><span /></a>
        </section>

        <Marquee items={allTech} />

        {/* ---------------- ABOUT ---------------- */}
        <section id="about" className="section section-alt">
          <div className="wrap about-grid reveal">
            <div>
              <p className="kicker">01 / ABOUT ME</p>
              <Title lead="Engineering ideas" accent="into impact." />
            </div>
            <div className="about-text">
              <p>I&apos;m a Computer Science and Engineering graduate from <strong>American International University-Bangladesh (AIUB)</strong>, majoring in Information Systems. I&apos;ve built and deployed production-level systems with <strong>Django, DRF, React, Next.js and PostgreSQL</strong>.</p>
              <p>Alongside engineering, I do applied machine learning and computer vision research in Python and PyTorch. My thesis explores <strong>region-disentangled vision-language learning for zero-shot facial expression recognition</strong>. I bring research rigour to software, and care about shipping reliable, scalable solutions with a team.</p>
              <dl className="facts">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.count ? <CountUp {...f.count} /> : f.value}{f.unit && <span className="unit">{f.unit}</span>}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ---------------- EXPERIENCE ---------------- */}
        <section id="experience" className="section wrap">
          <div className="reveal">
            <p className="kicker">02 / EXPERIENCE</p>
            <Title lead="Where I've" accent="contributed." />
            <div className="experience">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="exp-meta">{experience.period}<span>{experience.type.toUpperCase()}</span></div>
              <div className="exp-body">
                <h3>{experience.title}</h3>
                <p className="company">{experience.company}</p>
                <ul>{experience.points.map((p, i) => <li className="stagger-item" style={stagger(i + 1)} key={p}>{p}</li>)}</ul>
                <ul className="chips" aria-label="Technologies">{experience.stack.map((s, i) => <li className="chip-pop" style={stagger(i)} key={s}>{s}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- PROJECTS ---------------- */}
        <section id="projects" className="section section-alt">
          <div className="wrap reveal">
            <p className="kicker">03 / SELECTED WORK</p>
            <div className="section-head">
              <Title lead="Projects that" accent="speak." />
              <p>Client systems from my internship, academic builds and independent experiments.</p>
            </div>
            <Projects projects={projects} />
          </div>
        </section>

        {/* ---------------- RESEARCH ---------------- */}
        <section id="research" className="section wrap">
          <div className="reveal">
            <p className="kicker">04 / RESEARCH</p>
            <div className="section-head">
              <Title lead="Curiosity," accent="published." />
              <p>Conference papers across computer vision, IoT, applied ML and data analysis — IEEE, AIP and Springer.</p>
            </div>
            <Research papers={research} />
            <p className="research-note">Full citations are in the <a href={site.cvDownload} download="Abida_Afrin_CV.pdf">downloadable CV</a> and on <a href={site.scholar} target="_blank" rel="noreferrer noopener">Google Scholar<NewTab /></a>.</p>
          </div>
        </section>

        {/* ---------------- SKILLS ---------------- */}
        <section id="skills" className="section section-alt">
          <div className="wrap reveal">
            <p className="kicker">05 / TOOLKIT</p>
            <Title lead="Technologies I" accent="work with." />
            <div className="skills-grid">
              {skillGroups.map((g, i) => (
                <div className="skill-group stagger-item" style={stagger(i)} key={g.name}>
                  <div className="skill-top"><span className="skill-icon" aria-hidden="true">{g.icon}</span><h3>{g.name}</h3><span className="skill-n">{String(i + 1).padStart(2, "0")}</span></div>
                  <ul className="chips">{g.items.map((x, j) => <li className="chip-pop" style={stagger(i * 2 + j)} key={x}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- EDUCATION & HIGHLIGHTS ---------------- */}
        <section className="section wrap" id="education">
          <div className="reveal">
            <p className="kicker">06 / EDUCATION &amp; HIGHLIGHTS</p>
            <Title lead="Always" accent="learning." />
            <div className="edu-layout">
              <ol className="edu-timeline">
                {education.map((e, i) => (
                  <li className="edu-step stagger-item" style={stagger(i * 2)} key={e.degree}>
                    <span className="edu-dot" aria-hidden="true" />
                    <span className="tiny-label">{e.period}</span>
                    <h3>{e.degree}</h3>
                    <p>{e.school}</p>
                    {e.detail && <p>{e.detail}</p>}
                    <p className="edu-score">{e.score}</p>
                    {e.thesis && <p className="thesis"><span>Thesis</span>{e.thesis}</p>}
                  </li>
                ))}
              </ol>
              <ul className="highlights">
                {highlights.map((h, i) => (
                  <li className="hl-card stagger-item" style={stagger(i + 1)} key={h.title}>
                    <span className="hl-icon" data-kind={h.kind} aria-hidden="true">{h.icon}</span>
                    <div>
                      <span className="hl-kind">{h.kind} · {h.when}</span>
                      <h3>{h.title}</h3>
                      <p>{h.org}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section id="contact" className="contact-section">
          <div className="wrap contact-content reveal">
            <p className="kicker">07 / LET&apos;S CONNECT</p>
            <Title lead="Have a project or" accent="opportunity in mind?" />
            <p>I&apos;m looking for software engineering, full-stack and applied AI roles. I&apos;d love to hear from you.</p>
            <a className="contact-email" href={`mailto:${site.email}`}><span>{site.email}</span> <Arrow /></a>
            <div className="contact-actions">
              <CopyEmail email={site.email} />
              <a className="magnetic" href={site.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn <Arrow /><NewTab /></a>
              <a className="magnetic" href={site.github} target="_blank" rel="noreferrer noopener">GitHub <Arrow /><NewTab /></a>
              <a className="magnetic" href={site.cvDownload} download="Abida_Afrin_CV.pdf">Download CV ↓</a>
              <a className="magnetic" href={site.cv} target="_blank" rel="noreferrer noopener">View CV <Arrow /><NewTab /></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <span>© <Year /> {site.name}</span>
          <span>Designed &amp; built with Next.js</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
