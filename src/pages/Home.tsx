import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowDown,
  Check,
  Globe,
  Code2,
  Workflow,
  Sparkles,
} from "lucide-react";
import { site } from "../config/site";
import { faqs, values, industries } from "../data/content";
import { projects, type Project } from "../data/projects";
import {
  Button,
  SectionTitle,
  ServicesGrid,
  ProjectCard,
  ProjectModal,
  TechStack,
  Process,
  Marketplace,
  Testimonials,
  FinalCTA,
} from "../components/ui";
export default function Home() {
  const [project, setProject] = useState<Project | null>(null);
  return (
    <>
      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy">
            <div className="availability">
              <span />
              {site.availability}
            </div>
            <div className="eyebrow hero-eyebrow">
              ELIJAH ADIO · AI SOLUTIONS DEVELOPER
            </div>
            <h1>
              Building intelligent
              <br />
              digital experiences
              <br />
              that move businesses
              <br />
              <em>forward.</em>
            </h1>
            <p>
              I develop AI-powered applications, intelligent agents, voice
              receptionists, and modern digital solutions that help businesses
              work smarter, scale faster, and deliver better customer
              experiences.
            </p>
            <div className="hero-actions">
              <Button to="/portfolio">Explore My Work</Button>
              <Link className="hero-secondary" to="/contact">
                Let’s discuss your project <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="hero-foot">
              <div className="tiny-orbit">
                <Globe size={18} />
              </div>
              <span>Working remotely. Building for the world.</span>
            </div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-frame">
              <img
                src="/images/elijah-portrait.webp"
                alt="Elijah Adio, AI solutions developer, working at his desk"
                width="900"
                height="1200"
                fetchPriority="high"
              />
              <div className="portrait-shade" />
              <div className="portrait-label">
                <span>THE HUMAN BEHIND THE TECHNOLOGY</span>
                <strong>
                  Elijah Adio<span>↗</span>
                </strong>
                <p>Full-Stack Engineer & AI Automation Specialist</p>
              </div>
            </div>
            <span className="portrait-corner corner-one" />
            <span className="portrait-corner corner-two" />
            <div className="floating-tag">
              <Sparkles size={17} />
              <div>
                Ideas → intelligent solutions
                <span>Designed around your business.</span>
              </div>
            </div>
            <div className="portrait-side">
              THOUGHTFUL CODE. REAL POSSIBILITIES.
            </div>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>STRATEGY MEETS TECHNOLOGY.</span>
          <a href="#expertise" aria-label="Scroll to expertise">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
          <span>01 — INTRODUCTION</span>
        </div>
      </section>
      <section id="expertise" className="trust-strip">
        <div className="container">
          <span>
            BUILT ON A<br />
            <strong>CONNECTED EXPERTISE</strong>
          </span>
          <div>
            <Sparkles /> AI solutions
          </div>
          <div>
            <Code2 /> Full-stack development
          </div>
          <div>
            <Workflow /> Intelligent automation
          </div>
          <a href={site.upwork} target="_blank" rel="noreferrer">
            upwork <ArrowUpRight size={14} />
          </a>
          <a href={site.fiverr} target="_blank" rel="noreferrer">
            fiverr. <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
      <section className="section warm">
        <div className="container about-intro">
          <div className="about-photo">
            <img
              loading="lazy"
              src="/images/elijah-portrait.webp"
              alt="Elijah Adio at his workspace"
              width="900"
              height="1200"
            />
            <span>
              Curious by nature.
              <br />
              <em>A builder by choice.</em>
            </span>
          </div>
          <div>
            <SectionTitle
              eyebrow="A PARTNER IN YOUR NEXT CHAPTER"
              title={
                <>
                  Technology is the tool.
                  <br />
                  <em>Your business is the focus.</em>
                </>
              }
            />
            <p>
              I’m Elijah Adio, an AI Solutions Developer and Full-Stack Engineer
              passionate about turning business ideas into practical digital
              solutions.
            </p>
            <p>
              I bring together modern web development, intelligent agents and
              connected workflows to help you build what comes next—with
              clarity, purpose and care.
            </p>
            <div className="intro-pillars">
              <span>
                <Check size={16} /> Business-led thinking
              </span>
              <span>
                <Check size={16} /> End-to-end execution
              </span>
            </div>
            <Button to="/about" outline>
              Get to Know Me
            </Button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="WHAT I CAN HELP YOU BUILD"
            title={
              <>
                Intelligent solutions.
                <br />
                Meaningful possibilities.
              </>
            }
            text="From your first idea to the systems behind your business, I connect strategy, design and development."
          >
            <Link className="text-link" to="/services">
              Explore all services <ArrowUpRight size={17} />
            </Link>
          </SectionTitle>
          <ServicesGrid />
        </div>
      </section>
      <section className="section warm portfolio-section">
        <div className="container">
          <SectionTitle
            eyebrow="SELECTED CONCEPTS"
            title={<>A glimpse of what’s possible.</>}
            text="A collection of concept studies exploring real business challenges through thoughtful digital solutions."
          >
            <Link className="text-link" to="/portfolio">
              View all 30 concepts <ArrowUpRight size={17} />
            </Link>
          </SectionTitle>
          <div className="featured-grid">
            {[projects[0], projects[3], projects[27]].map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={setProject} />
            ))}
          </div>
          <p className="small concept-caption">
            Concept interfaces are illustrative. These are not completed client
            engagements.
          </p>
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <SectionTitle
            eyebrow="MORE THAN A TECHNICAL SKILL SET"
            title="The way I work makes the difference."
          />
          <div className="values-grid">
            {values.map(([title, desc], i) => (
              <div key={title}>
                <span className="value-number">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <TechStack />
      <Process />
      <section className="section warm">
        <div className="container">
          <SectionTitle
            eyebrow="BUILT AROUND REAL-WORLD NEEDS"
            title="Different industries. Shared possibilities."
            text="Examples of where intelligent systems can help—not claims of previous client work."
          />
          <div className="industries-grid">
            {industries.map(([title, desc]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />
      <Marketplace />
      <section className="section warm">
        <div className="container faq-layout">
          <SectionTitle
            eyebrow="A LITTLE MORE CLARITY"
            title={
              <>
                Questions?
                <br />
                Let’s start here.
              </>
            }
            text="A few useful answers before our first conversation."
          />
          <div className="faqs">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span>+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
      <ProjectModal project={project} onClose={() => setProject(null)} />
    </>
  );
}

