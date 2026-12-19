"use client";
import { useEffect, useRef, useState } from "react";
import {
  motion, AnimatePresence, useScroll, useTransform, useSpring,
  useMotionValue, useVelocity, useAnimationFrame, animate,
} from "framer-motion";
import Lenis from "lenis";
import { profile, about, projects, journey, skills, hackathons, certs } from "./data";

const ease = [0.76, 0, 0.24, 1];

/* ---------------- loader ---------------- */
function Loader({ onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const c = animate(0, 100, { duration: 1.4, ease: "easeInOut", onUpdate: (v) => setN(Math.round(v)) });
    const t = setTimeout(onDone, 1600);
    return () => { c.stop(); clearTimeout(t); };
  }, [onDone]);
  return (
    <motion.div className="loader" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease }}>
      <div className="loader-name">AYUSH CHAUDHARY — PORTFOLIO</div>
      <div className="loader-count">{n}</div>
    </motion.div>
  );
}

/* ---------------- cursor buddy (chibi) ---------------- */
function Buddy() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const bx = useSpring(x, { stiffness: 90, damping: 16, mass: 0.8 });
  const by = useSpring(y, { stiffness: 90, damping: 16, mass: 0.8 });
  const tilt = useTransform(useVelocity(bx), [-1500, 1500], [-25, 25]);
  useEffect(() => {
    const m = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} />
      <motion.div className="buddy" style={{ x: bx, y: by, rotate: tilt, translateX: 16, translateY: 12 }}>
        <img src="/chibi.svg" alt="" width="54" height="76" draggable="false" />
      </motion.div>
    </>
  );
}

/* ---------------- hero ---------------- */
function Hero({ ready }) {
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(900);
  useEffect(() => { const r = () => setVh(window.innerHeight); r(); window.addEventListener("resize", r); return () => window.removeEventListener("resize", r); }, []);
  const scrollYProgress = useTransform(scrollY, [0, vh], [0, 1], { clamp: true });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const dim = useTransform(scrollYProgress, [0, 1], [1, 0.25]);
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const word = "PORTFOLIO";

  // Safari/iOS ignores textLength + lengthAdjust on SVG <text>, so the word overflowed and got clipped.
  // Measure the real width once fonts load and squeeze it to exactly 1000 units with a scaleX transform.
  const wordRef = useRef(null);
  const [wordScale, setWordScale] = useState(1);
  useEffect(() => {
    let alive = true;
    const fit = () => {
      const el = wordRef.current;
      if (!el || !alive) return;
      const w = el.getBBox().width;
      if (w > 0) setWordScale(1000 / w);
    };
    fit();
    if (document.fonts) {
      document.fonts.ready.then(fit);
      document.fonts.addEventListener?.("loadingdone", fit);
    }
    return () => { alive = false; document.fonts?.removeEventListener?.("loadingdone", fit); };
  }, []);

  return (
      <section className="hero" id="home">
        <motion.div className="hero-inner" style={{ scale, opacity: dim }}>
          {/* big PORTFOLIO word behind the photo, full width like the reference */}
          <motion.div className="big-word" style={{ y: wordY }}>
            <motion.svg viewBox="0 0 1000 285" preserveAspectRatio="xMidYMid meet" width="100%"
              initial={{ clipPath: "inset(100% 0 0 0)", y: 60 }} animate={ready ? { clipPath: "inset(0% 0 0 0)", y: 0 } : {}}
              transition={{ duration: 1.2, ease }}>
              <defs>
                <linearGradient id="wordFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#d4111e" />
                  <stop offset="0.6" stopColor="#c50f1b" />
                  <stop offset="1" stopColor="#5e0509" />
                </linearGradient>
              </defs>
              <text ref={wordRef} x="0" y="282" transform={`scale(${wordScale} 1)`}
                fontFamily="Anton, Impact, sans-serif" fontSize="352" fill="url(#wordFill)">{word}</text>
            </motion.svg>
          </motion.div>
          <div className="hero-shadow" />

          {/* photo */}
          <motion.div className="hero-photo" style={{ y: photoY }}
            initial={{ opacity: 0, y: 120, scale: 1.08 }} animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.3, ease, delay: 0.35 }}>
            <img src="/ayush.webp" alt="Ayush Chaudhary" />
          </motion.div>
          <div className="hero-fade" />

          {/* name + tagline */}
          <motion.div className="hero-text" style={{ y: textY }}>
            <motion.div className="hello" initial={{ opacity: 0, x: -30 }} animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}>Hello, I&apos;m</motion.div>
            <h1 className="hero-name">
              {[profile.first, profile.last].map((l, i) => (
                <span className="mask" key={l}>
                  <motion.span initial={{ y: "105%" }} animate={ready ? { y: "0%" } : {}}
                    transition={{ duration: 1, ease, delay: 0.8 + i * 0.12 }}>{l}</motion.span>
                </span>
              ))}
            </h1>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.15 }}>
              <div className="hero-tag">{profile.tagline}</div>
              <p className="hero-line">{profile.line}</p>
            </motion.div>
          </motion.div>
          <div className="scroll-hint">SCROLL</div>
        </motion.div>
      </section>
  );
}

/* ---------------- helpers ---------------- */
function SlideTitle({ children, from = 25 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 35%"] });
  const x = useTransform(scrollYProgress, [0, 1], [`${from}%`, "0%"]);
  return (
    <div className="title-row" ref={ref}>
      <motion.h2 className="section-title" style={{ x }}
        initial={{ filter: "blur(18px)", opacity: 0 }} whileInView={{ filter: "blur(0px)", opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.1, ease }}>
        {children}
      </motion.h2>
    </div>
  );
}

function Reveal({ children, delay = 0, y = 50, className }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, ease, delay }}>
      {children}
    </motion.div>
  );
}

/* ---------------- about ---------------- */
function About() {
  return (
    <section className="panel section" id="about">
      <div className="kicker">01 — About me</div>
      <SlideTitle>About <em>me.</em></SlideTitle>
      <div className="about-grid">
        <Reveal>
          <p className="about-lead">Currently building <span>ML systems</span> that go from notebook to <span>production</span>.</p>
          <div className="stats">
            <div className="stat"><b>10+</b><span>hackathons & challenges</span></div>
            <div className="stat"><b>#10</b><span>of 675, first solo hack</span></div>
            <div className="stat"><b>7</b><span>shipped projects</span></div>
            <div className="stat"><b>2029</b><span>graduating</span></div>
          </div>
        </Reveal>
        <div>
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.12}><p className="about-p">{p}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- projects (stacking cards) ---------------- */
function Card({ p, i, total, progress }) {
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.04]);
  const shade = useTransform(progress, [Math.min(start + 1 / total, 0.999), 1], [0, 0.55]);
  return (
    <div className="card-wrap">
      <motion.div className="card" style={{ scale, top: `${i * 22}px`, position: "relative" }}>
        <motion.div className="card-shade" style={{ opacity: shade }} />
        <div style={{ position: "relative" }}>
          <div className="card-num">{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</div>
          <h3>{p.name}</h3>
          <div className="card-tag">{p.tag}</div>
          <p style={{ marginTop: 18 }}>{p.desc}</p>
        </div>
        <div className="card-right">
          <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
            {p.live && <a className="card-link ghost" href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
            {p.link ? <a className="card-link" href={p.link} target="_blank" rel="noreferrer">View on GitHub ↗</a>
              : <span className="card-link ghost">Private build</span>}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Projects() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section className="projects section" id="work" style={{ position: "relative", zIndex: 5 }}>
      <div className="kicker">02 — Selected work</div>
      <SlideTitle from={-20}>Projects<em>.</em></SlideTitle>
      <div className="cards" ref={ref}>
        {projects.map((p, i) => <Card key={p.name} p={p} i={i} total={projects.length} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}

/* ---------------- hackathons ---------------- */
function Hackathons() {
  return (
    <section className="panel section hacks" id="hackathons" style={{ zIndex: 6 }}>
      <div className="kicker">03 — Competitions</div>
      <SlideTitle>Hackathons<em>.</em></SlideTitle>
      <div className="hack-grid">
        {hackathons.map((h, i) => (
          <motion.div className="hack" key={h.name}
            initial={{ opacity: 0, y: 80, rotateX: 25 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease, delay: (i % 3) * 0.1 }}
            whileHover={{ y: -8 }}>
            <div className="hack-result"><b>{h.result}</b><span>{h.of}</span></div>
            <h4>{h.name}</h4>
            <div className="hack-org">{h.org}</div>
            <p>{h.text}</p>
          </motion.div>
        ))}
      </div>
      <Reveal className="certs">
        <div className="kicker" style={{ marginBottom: 14 }}>Certificates & programs</div>
        {certs.map((c) => <div className="cert" key={c}><span>✦</span>{c}</div>)}
      </Reveal>
    </section>
  );
}

/* ---------------- journey ---------------- */
function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  return (
    <section className="section" id="journey" style={{ zIndex: 6, position: "relative", background: "var(--bg)" }}>
      <div className="kicker">04 — Experience</div>
      <SlideTitle>Journey<em>.</em></SlideTitle>
      <div className="timeline" ref={ref}>
        <div className="tl-line"><motion.div className="tl-fill" style={{ scaleY: fill }} /></div>
        {journey.map((j, i) => (
          <Reveal className="tl-item" key={i} y={60}>
            <span className="tl-dot" />
            <div className="tl-year">{j.year}</div>
            <div>
              <h4>{j.title}</h4>
              <div className="tl-place">{j.place}</div>
              <p className="tl-text">{j.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- skills ---------------- */
function Skills() {
  return (
    <section className="skills panel section" id="skills" style={{ zIndex: 6 }}>
      <div className="kicker">05 — Toolbox</div>
      <SlideTitle from={-20}>Skills<em>.</em></SlideTitle>
      <div style={{ marginTop: "8vh" }}>
        {skills.map((s, i) => (
          <motion.div className="skill-row" key={s.group}
            initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.9, ease, delay: i * 0.08 }}>
            <div className="skill-group">{s.group}</div>
            <div className="skill-items">{s.items}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- contact ---------------- */
function Marquee({ text, speed = 60 }) {
  const x = useMotionValue(0);
  const ref = useRef(null);
  useAnimationFrame((_, dt) => {
    const w = ref.current ? ref.current.scrollWidth / 2 : 1;
    let v = x.get() - (speed * dt) / 1000;
    if (v <= -w) v += w;
    x.set(v);
  });
  return (
    <motion.div className="contact-marquee" ref={ref} style={{ x, display: "inline-block" }}>
      {text}&nbsp;{text}&nbsp;
    </motion.div>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <Marquee text="LET'S WORK TOGETHER — " speed={90} />
      <div className="contact-body">
        <Reveal>
          <div className="kicker" style={{ color: "#0a0a0b" }}>Got an idea, internship or hackathon?</div>
          <a className="contact-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </Reveal>
        <motion.a className="contact-btn" href={`mailto:${profile.email}`}
          whileHover={{ scale: 1.08, rotate: -6 }} whileTap={{ scale: 0.95 }}>Say<br />hello ↗</motion.a>
      </div>
      <div className="footer">
        <span>© {new Date().getFullYear()} Ayush Chaudhary</span>
        <span>Built with Next.js · Chennai / Kanpur</span>
      </div>
    </section>
  );
}

/* ---------------- page ---------------- */
export default function Portfolio() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a) { e.preventDefault(); lenis.scrollTo(a.getAttribute("href"), { duration: 1.6 }); }
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(id); lenis.destroy(); document.removeEventListener("click", onClick); };
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader key="l" onDone={() => setLoading(false)} />}</AnimatePresence>
      <Buddy />
      <nav className="nav">
        <a href="#home" className="nav-name">Ayush Chaudhary</a>
        <div className="nav-links">
          <a href="#about">About</a><a href="#work">Work</a><a href="#hackathons">Hackathons</a><a href="#journey">Journey</a>
          <a href="#skills">Skills</a><a href="#contact">Contact</a>
        </div>
      </nav>
      <main>
        <div className="hero-stack">
          <Hero ready={!loading} />
          <About />
        </div>
        <Projects />
        <Hackathons />
        <Journey />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
