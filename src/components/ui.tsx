import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  MessageCircle,
  Code2,
  AudioLines,
  Workflow,
  Layers,
  Sparkles,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { site } from "../config/site";
import { services, process, technologies, testimonials } from "../data/content";
import type { Project } from "../data/projects";
export const icons = [Sparkles, AudioLines, Bot, Code2, Layers, Workflow];
export function Button({
  to,
  children,
  outline = false,
}: {
  to: string;
  children: ReactNode;
  outline?: boolean;
}) {
  return (
    <Link className={"button " + (outline ? "outline" : "")} to={to}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function SectionTitle({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">
          <span />
          {eyebrow}
        </div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {children}
    </div>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="wordmark" aria-label="Elijah Adio home">
          elijah adio<span>.</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className={open ? "navlinks open" : "navlinks"}
        >
          {[
            ["/", "Home"],
            ["/about", "About"],
            ["/services", "Services"],
            ["/portfolio", "Portfolio"],
            ["/contact", "Contact"],
          ].map(([url, label]) => (
            <NavLink end={url === "/"} to={url} key={url}>
              {label}
            </NavLink>
          ))}
        </nav>
        <Link className="nav-cta" to="/contact">
          Let’s Talk <ArrowUpRight size={16} />
        </Link>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Link to="/" className="wordmark">
            elijah adio<span>.</span>
          </Link>
          <p>
            Thoughtful technology.
            <br />
            Intelligent possibilities.
          </p>
          <span className="small muted">
            AI Solutions Developer · Full-Stack Engineer
          </span>
        </div>
        <div>
          <h3>Explore</h3>
          {["About", "Services", "Portfolio", "Contact"].map((x) => (
            <Link key={x} to={"/" + x.toLowerCase()}>
              {x}
            </Link>
          ))}
        </div>
        <div>
          <h3>What I build</h3>
          {services.slice(0, 3).map((s) => (
            <Link key={s.id} to={"/services#" + s.id}>
              {s.title}
            </Link>
          ))}
        </div>
        <div>
          <h3>Let’s connect</h3>
          <a href={site.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp <ArrowUpRight size={12} />
          </a>
          <a href={"tel:" + site.phone}>{site.phoneDisplay}</a>
          {site.email && <a href={"mailto:" + site.email}>{site.email}</a>}
          <div className="socials">
            <a href={site.upwork} target="_blank" rel="noreferrer">
              Upwork ↗
            </a>
            <a href={site.fiverr} target="_blank" rel="noreferrer">
              Fiverr ↗
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Elijah Adio. All rights reserved.
        </span>
        <span>Built with intention. Designed for what’s next.</span>
      </div>
    </footer>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <div className="eyebrow">
          <span />
          LET’S CREATE WHAT’S NEXT
        </div>
        <h2>
          Have an idea?
          <br />
          Let’s build something <em>intelligent.</em>
        </h2>
        <p>
          Whether you need a modern website, an AI-powered application, an
          intelligent assistant, or a complete business automation system, let’s
          bring your idea to life.
        </p>
        <Button to="/contact">Start a Project</Button>
      </div>
      <span className="cta-orbit" aria-hidden="true" />
    </section>
  );
}
export function ServicesGrid() {
  return (
    <div className="services-grid">
      {services.map((s, i) => {
        const Icon = icons[i];
        return (
          <Link className="service-card" to={"/services#" + s.id} key={s.id}>
            <div className="card-top">
              <Icon size={25} />
              <span>0{i + 1}</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.short}</p>
            <div className="service-benefit">{s.benefit}</div>
            <span className="text-link">
              Explore service <ArrowUpRight size={16} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
export function Process() {
  return (
    <section className="section process">
      <div className="container">
        <SectionTitle
          eyebrow="FROM IDEA TO IMPACT"
          title="A clear path. A shared vision."
          text="A collaborative process that keeps the business goal in focus, from our first conversation to launch."
        />
        <div className="process-grid">
          {process.map(([name, desc], i) => (
            <div key={name}>
              <div className="step-number">
                0{i + 1}
                <span />
              </div>
              <h3>{name}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <section className="section tech-section">
      <div className="container">
        <SectionTitle
          eyebrow="THE RIGHT TOOLS, PURPOSEFULLY APPLIED"
          title="A connected technical ecosystem."
        >
          <div className="carousel-controls">
            <button
              aria-label="Previous technologies"
              onClick={() =>
                ref.current?.scrollBy({ left: -360, behavior: "smooth" })
              }
            >
              <ChevronLeft />
            </button>
            <button
              aria-label="Next technologies"
              onClick={() =>
                ref.current?.scrollBy({ left: 360, behavior: "smooth" })
              }
            >
              <ChevronRight />
            </button>
          </div>
        </SectionTitle>
        <div
          className="tech-carousel"
          ref={ref}
          tabIndex={0}
          aria-label="Technology groups"
        >
          {Object.entries(technologies).map(([group, items], i) => {
            const Icon = icons[i % icons.length];
            return (
              <div className="tech-group" key={group}>
                <Icon size={24} />
                <h3>{group}</h3>
                <div className="chips">
                  {items.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function Marketplace() {
  return (
    <section className="section marketplace">
      <div className="container marketplace-grid">
        <div>
          <div className="eyebrow">
            <span />
            WORK TOGETHER, YOUR WAY
          </div>
          <h2>
            Let’s connect where
            <br />
            you feel at home.
          </h2>
          <p>
            Explore my professional profiles, or start a conversation directly.
          </p>
        </div>
        <a
          href={site.upwork}
          target="_blank"
          rel="noreferrer"
          className="market-card"
        >
          <span className="market-logo upwork">upwork</span>
          <p>View my profile and discuss your project on Upwork.</p>
          <span className="text-link">
            Visit Upwork <ArrowUpRight size={17} />
          </span>
        </a>
        <a
          href={site.fiverr}
          target="_blank"
          rel="noreferrer"
          className="market-card"
        >
          <span className="market-logo">
            fiverr<span>.</span>
          </span>
          <p>Explore my services and get in touch through Fiverr.</p>
          <span className="text-link">
            Visit Fiverr <ArrowUpRight size={17} />
          </span>
        </a>
      </div>
    </section>
  );
}
export function Testimonials() {
  const items = testimonials.filter((t) => t.published && t.quote && t.name);
  const [index, setIndex] = useState(0);
  if (!items.length)
    return (
      <section className="testimonial-empty container">
        <span className="quote-mark">“</span>
        <div>
          <div className="eyebrow">CLIENT PERSPECTIVES</div>
          <h3>Good work starts with trust.</h3>
          <p>
            Client stories will be shared here as approved testimonials become
            available.
          </p>
        </div>
        <Link className="text-link" to="/contact">
          Let’s start a conversation <ArrowUpRight size={17} />
        </Link>
      </section>
    );
  const t = items[index % items.length];
  return (
    <section className="section container">
      <blockquote>
        <p>{t.quote}</p>
        <cite>
          {t.name} · {t.role} {t.company}
        </cite>
        {t.photo && <img src={t.photo} alt={t.name} width="64" />}
        {t.source && (
          <a href={t.source} target="_blank" rel="noreferrer">
            Read original review
          </a>
        )}
      </blockquote>
      <button
        onClick={() => setIndex((index + 1) % items.length)}
        aria-label="Next testimonial"
      >
        <ChevronRight />
      </button>
    </section>
  );
}
export function ProjectVisual({ project: p }: { project: Project }) {
  return (
    <div
      className={"project-visual visual-" + p.visual + " color-" + (p.id % 4)}
      role="img"
      aria-label={p.name + " conceptual interface mockup; illustrative data"}
    >
      <div className="mock-window">
        <div className="mock-bar">
          <i />
          <i />
          <i />
          <span>{p.name}</span>
          <span>⋯</span>
        </div>
        <div className="mock-body">
          <aside>
            <span className="mock-brand">
              {p.name.split(" ").slice(0, 2).join(" ")}
              <b>✳</b>
            </span>
            <span className="mock-nav active">Overview</span>
            <span className="mock-nav">Workspace</span>
            <span className="mock-nav">Activity</span>
            <span className="mock-nav">Settings</span>
            <span className="mock-bottom">Concept interface</span>
          </aside>
          <div className="mock-content">
            <div className="mock-title">
              {p.visual === "voice"
                ? "Your conversations, connected."
                : p.visual === "workflow"
                  ? "Your workflow, in motion."
                  : p.visual === "chat"
                    ? "How can I help today?"
                    : p.visual === "website"
                      ? "Designed for what’s next."
                      : p.visual === "document"
                        ? "Clarity in every detail."
                        : "A little more clarity. A lot more possibility."}
            </div>
            <span className="mock-sub">{p.description}</span>
            {p.visual === "voice" ? (
              <>
                <div className="waveform">
                  {Array.from({ length: 27 }, (_, i) => (
                    <i key={i} style={{ height: 14 + ((i * 19) % 57) }} />
                  ))}
                </div>
                <div className="mock-call">
                  <span>◎</span> Voice workspace <b>Ready</b>
                </div>
              </>
            ) : p.visual === "workflow" ? (
              <div className="flow-nodes">
                {[
                  "New enquiry",
                  "AI review",
                  "Human approval",
                  "CRM update",
                ].map((x, i) => (
                  <div key={x}>
                    <span>{["↳", "✳", "✓", "⊞"][i]}</span>
                    {x}
                    {i < 3 && <b>↓</b>}
                  </div>
                ))}
              </div>
            ) : p.visual === "chat" ? (
              <div className="mock-chat">
                <div>Tell me what you’re looking for.</div>
                <div className="user">I’d like to explore the options.</div>
                <div>
                  Let’s find the right next step together.
                  <div className="mini-chips">
                    <span>Explore</span>
                    <span>Learn more ↗</span>
                  </div>
                </div>
              </div>
            ) : p.visual === "website" ? (
              <div className="mock-site">
                <span>A BETTER WAY FORWARD</span>
                <h4>
                  Big ideas.
                  <br />
                  Beautifully realised.
                </h4>
                <b>Discover more ↗</b>
                <div className="abstract-circle" />
              </div>
            ) : p.visual === "document" ? (
              <div className="mock-document">
                <div>DOCUMENT WORKSPACE</div>
                <i />
                <i />
                <i />
                <i />
                <span>✳ Insights, with context.</span>
              </div>
            ) : (
              <>
                <div className="mock-stats">
                  <div>
                    Workspace<b>Overview</b>
                  </div>
                  <div>
                    Projects<b>In focus</b>
                  </div>
                  <div>
                    Assistant<b>Ready</b>
                  </div>
                </div>
                <div className="mock-chart">
                  <span>Activity · Illustrative view</span>
                  <div>
                    {[28, 45, 34, 70, 52, 68, 82, 66, 90, 76, 97, 86].map(
                      (n, i) => (
                        <i key={i} style={{ height: n + "%" }} />
                      ),
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <button className="project-card" onClick={() => onOpen(project)}>
      <ProjectVisual project={project} />
      <div className="project-info">
        <div>
          <span className="project-category">
            {project.category} <span> / CONCEPT</span>
          </span>
          <h3>{project.name}</h3>
        </div>
        <ArrowUpRight size={22} />
      </div>
    </button>
  );
}
export function ProjectModal({
  project: p,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (p) {
      ref.current?.showModal();
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [p]);
  if (!p) return null;
  return (
    <dialog
      ref={ref}
      className="project-dialog"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="project-title"
    >
      <button
        className="dialog-close"
        aria-label="Close project details"
        onClick={onClose}
      >
        <X />
      </button>
      <ProjectVisual project={p} />
      <div className="dialog-content">
        <div className="eyebrow">
          PROJECT {String(p.id).padStart(2, "0")} · {p.kind}
        </div>
        <h2 id="project-title">{p.name}</h2>
        <p>{p.description}</p>
        <p className="concept-note">
          An illustrative concept study, not a completed client engagement. The
          interface explores a proposed solution; no live application or client
          results are claimed.
        </p>
        <div className="detail-grid">
          <div>
            <h3>The challenge</h3>
            <p>{p.problem}</p>
          </div>
          <div>
            <h3>The proposed solution</h3>
            <p>{p.solution}</p>
          </div>
        </div>
        <h3>Planned functionality</h3>
        <ul className="check-list">
          {p.features.map((f) => (
            <li key={f}>
              <Check size={16} />
              {f}
            </li>
          ))}
        </ul>
        <h3>Proposed technology stack</h3>
        <div className="chips">
          {p.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="dialog-actions">
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer">
              Live demo <ExternalLink size={15} />
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer">
              GitHub <ExternalLink size={15} />
            </a>
          )}
          <Link
            to={"/contact?project=" + encodeURIComponent(p.name)}
            className="button"
            onClick={onClose}
          >
            Discuss a similar project <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </dialog>
  );
}
export function FloatingLinks() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const f = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="floating-links">
      <a
        className="whatsapp-float"
        href={site.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Talk to Elijah on WhatsApp"
      >
        <MessageCircle size={22} />
      </a>
      {visible && (
        <button
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
