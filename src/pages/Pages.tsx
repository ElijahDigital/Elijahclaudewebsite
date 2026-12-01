import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  Phone,
  Mail,
  MessageCircle,
  Send,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { site } from "../config/site";
import { services, values } from "../data/content";
import { projects, categories, type Project } from "../data/projects";
import {
  Button,
  SectionTitle,
  ProjectCard,
  ProjectModal,
  TechStack,
  Process,
  Marketplace,
  FinalCTA,
  icons,
} from "../components/ui";
export function About() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <div className="eyebrow">
            <span />
            THE PERSON BEHIND THE WORK
          </div>
          <h1>
            Thoughtful by nature.
            <br />
            <em>Purposeful by design.</em>
          </h1>
          <p>
            Elijah Adio · AI Solutions Developer · Full-Stack Engineer · AI
            Automation Specialist
          </p>
        </div>
      </section>
      <section className="section warm">
        <div className="container about-page-grid">
          <div className="about-page-photo">
            <img
              src="/images/elijah-portrait.webp"
              alt="Elijah Adio, developer and automation specialist"
              width="900"
              height="1200"
            />
            <div className="signature">
              Elijah Adio<span>Let’s build what comes next.</span>
            </div>
          </div>
          <div>
            <SectionTitle
              eyebrow="HELLO, I’M ELIJAH"
              title="I turn business ideas into practical digital solutions."
            />
            <p>
              I am Elijah Adio, an AI Solutions Developer and Full-Stack
              Engineer passionate about transforming business ideas into
              practical digital solutions.
            </p>
            <p>
              I specialize in building modern websites, intelligent web
              applications, AI agents, voice receptionists, and automated
              business systems.
            </p>
            <p>
              By combining full-stack development with AI-powered development
              tools, I help entrepreneurs, startups, and established businesses
              move from ideas to functional digital products.
            </p>
            <p>
              My approach goes beyond simply writing code. I focus on
              understanding the business problem, designing the right solution,
              building reliable systems, and creating experiences that are
              practical, scalable, and easy to use.
            </p>
            <Button to="/contact">Let’s Work Together</Button>
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionTitle
          eyebrow="MY DEVELOPMENT PHILOSOPHY"
          title="Make technology useful. Make the experience human."
        />
        <div className="values-grid">
          {values.map(([t, d]) => (
            <div key={t}>
              <Check className="gold" size={22} />
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
      <TechStack />
      <Process />
      <Marketplace />
      <FinalCTA />
    </>
  );
}
export function Services() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <div className="eyebrow">
            <span />
            SERVICES & SOLUTIONS
          </div>
          <h1>
            Build smarter.
            <br />
            <em>Move forward.</em>
          </h1>
          <p>
            Practical expertise across AI, product development and automation.
            Designed around the problem you need to solve.
          </p>
          <div className="service-jump">
            {services.map((s, i) => (
              <a key={s.id} href={"#" + s.id}>
                0{i + 1} {s.title}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </div>
      </section>
      {services.map((s, i) => {
        const Icon = icons[i];
        const related = projects
          .filter((p) =>
            i === 0
              ? p.tags.includes("AI Applications")
              : i === 1
                ? p.category === "Voice AI"
                : i === 2
                  ? p.category === "AI Agents"
                  : i === 3
                    ? p.category === "Full-Stack"
                    : i === 4
                      ? p.category === "Websites"
                      : p.category === "Automation",
          )
          .slice(0, 2);
        return (
          <section
            id={s.id}
            key={s.id}
            className={"section service-detail " + (i % 2 === 0 ? "warm" : "")}
          >
            <div className="container service-detail-grid">
              <div>
                <div className="service-detail-icon">
                  <Icon size={30} />
                  <span>0{i + 1}</span>
                </div>
                <h2>{s.title}</h2>
                <p className="lead">{s.short}</p>
                <p>{s.benefit}</p>
                <Button to={"/contact?service=" + encodeURIComponent(s.title)}>
                  Discuss This Service
                </Button>
              </div>
              <div>
                <h3>The problem worth solving</h3>
                <p>{s.problem}</p>
                <h3>What we can build</h3>
                <ul className="check-list">
                  {s.deliverables.map((d) => (
                    <li key={d}>
                      <Check size={16} />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="application-note">
                  <span className="eyebrow">IN PRACTICE</span>
                  <p>{s.application}</p>
                </div>
                <h3>Tools for the job</h3>
                <div className="chips">
                  {s.tools.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <h3 className="related-title">Explore relevant concepts</h3>
                {related.map((p) => (
                  <Link
                    className="related-project"
                    key={p.id}
                    to={"/portfolio?project=" + p.id}
                  >
                    {p.name}
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <Process />
      <FinalCTA />
    </>
  );
}
export function Portfolio() {
  const [params, setParams] = useSearchParams();
  const initial = Number(params.get("project"));
  const [selected, setSelected] = useState<Project | null>(
    projects.find((p) => p.id === initial) || null,
  );
  const [filter, setFilter] = useState("All Projects");
  const [search, setSearch] = useState("");
  const filtered = projects.filter(
    (p) =>
      (filter === "All Projects" || p.tags.includes(filter)) &&
      (p.name + " " + p.description + " " + p.stack.join(" "))
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <div className="eyebrow">
            <span />
            THE POSSIBILITY COLLECTION
          </div>
          <h1>
            Ideas made <em>tangible.</em>
          </h1>
          <p>
            30 concept studies. Different business challenges. One approach:
            make technology purposeful, intuitive and useful.
          </p>
          <div className="portfolio-disclosure">
            All entries are concept studies with illustrative interfaces. Live
            demos and repository links appear only when available.
          </div>
        </div>
      </section>
      <section className="section warm">
        <div className="container">
          <div className="portfolio-toolbar">
            <div className="filters" aria-label="Filter projects">
              {categories.map((c) => (
                <button
                  key={c}
                  aria-pressed={filter === c}
                  className={filter === c ? "active" : ""}
                  onClick={() => setFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="project-search">
              <span className="sr-only">Search concepts</span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search concepts or tools…"
              />
            </label>
          </div>
          <p className="result-count" aria-live="polite">
            {String(filtered.length).padStart(2, "0")} CONCEPTS /{" "}
            {filter.toUpperCase()}
          </p>
          <div className="portfolio-grid">
            {filtered.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                onOpen={(p) => {
                  setSelected(p);
                  setParams({ project: String(p.id) }, { replace: true });
                }}
              />
            ))}
          </div>
          {!filtered.length && (
            <div className="empty-search">
              <h2>No matching concepts.</h2>
              <p>Try a different keyword or category.</p>
              <button
                className="button"
                onClick={() => {
                  setSearch("");
                  setFilter("All Projects");
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
      <FinalCTA />
      <ProjectModal
        project={selected}
        onClose={() => {
          setSelected(null);
          setParams({}, { replace: true });
        }}
      />
    </>
  );
}
export function Contact() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  const [method, setMethod] = useState("Email");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    if (
      !site.formsEnabled ||
      ["localhost", "127.0.0.1"].includes(location.hostname)
    ) {
      setError(
        "This preview cannot send inquiries yet. Please use WhatsApp or call Elijah directly. Form delivery is enabled after Netlify Forms setup.",
      );
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    const data = new FormData(form);
    const body = new URLSearchParams();
    data.forEach((v, k) => body.append(k, String(v)));
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("success");
      form.reset();
      setMethod("Email");
    } catch {
      setStatus("error");
      setError(
        "Your inquiry could not be confirmed. Please try again or contact Elijah through WhatsApp.",
      );
    }
  }
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <div className="eyebrow">
            <span />
            LET’S START A CONVERSATION
          </div>
          <h1>
            Your next chapter
            <br />
            starts with <em>an idea.</em>
          </h1>
          <p>
            Tell me what you’re working on, what’s getting in the way, or what
            you’d love to build.
          </p>
        </div>
      </section>
      <section className="section warm">
        <div className="container contact-grid">
          <aside>
            <div className="availability dark">
              <span />
              {site.availability}
            </div>
            <h2>
              Let’s make
              <br />
              something useful.
            </h2>
            <p>
              A few details are all we need to begin. We’ll discuss your goals
              and decide on a practical way forward.
            </p>
            <a
              className="contact-channel"
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle />
              <div>
                <strong>Start on WhatsApp</strong>
                <span>A direct conversation about your idea</span>
              </div>
              <ArrowUpRight size={18} />
            </a>
            <a className="contact-channel" href={"tel:" + site.phone}>
              <Phone />
              <div>
                <strong>Give me a call</strong>
                <span>{site.phoneDisplay}</span>
              </div>
              <ArrowUpRight size={18} />
            </a>
            {site.email && (
              <a className="contact-channel" href={"mailto:" + site.email}>
                <Mail />
                <div>
                  <strong>Send an email</strong>
                  <span>{site.email}</span>
                </div>
                <ArrowUpRight size={18} />
              </a>
            )}
            <div className="contact-note">
              <span className="eyebrow">PREFER A FREELANCE PLATFORM?</span>
              <div className="socials">
                <a href={site.upwork} target="_blank" rel="noreferrer">
                  Upwork ↗
                </a>
                <a href={site.fiverr} target="_blank" rel="noreferrer">
                  Fiverr ↗
                </a>
              </div>
            </div>
          </aside>
          <div className="inquiry-card">
            <h2>Tell me about your project.</h2>
            <p>No perfect brief needed. A starting point is enough.</p>
            {status === "success" ? (
              <div role="status" className="form-success">
                <CheckCircle2 size={42} />
                <h3>Your inquiry has been submitted.</h3>
                <p>
                  Thank you for sharing your idea. Elijah can review your
                  details in his project inbox.
                </p>
                <button className="button" onClick={() => setStatus("idle")}>
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form name="project-inquiry" method="POST" onSubmit={submit}>
                <input type="hidden" name="form-name" value="project-inquiry" />
                <p className="honeypot">
                  <label>
                    Leave this empty
                    <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>
                <div className="form-grid">
                  <label>
                    Full name <span>*</span>
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      minLength={2}
                      maxLength={120}
                    />
                  </label>
                  <label>
                    Email address <span>*</span>
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      maxLength={254}
                    />
                  </label>
                  <label>
                    Company <small>optional</small>
                    <input
                      name="company"
                      autoComplete="organization"
                      placeholder="Your company"
                      maxLength={160}
                    />
                  </label>
                  <label>
                    Service required <span>*</span>
                    <select
                      required
                      name="service"
                      defaultValue={params.get("service") || ""}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((s) => (
                        <option key={s.id}>{s.title}</option>
                      ))}
                      <option>Not sure yet — let’s discuss</option>
                    </select>
                  </label>
                  <label>
                    Estimated budget <small>optional</small>
                    <select name="budget" defaultValue="">
                      <option value="">Select a range (USD)</option>
                      <option>Under $1,000</option>
                      <option>$1,000–$3,000</option>
                      <option>$3,000–$10,000</option>
                      <option>$10,000+</option>
                      <option>Let’s define the scope first</option>
                    </select>
                  </label>
                  <label>
                    Preferred contact method
                    <select
                      name="contact-method"
                      value={method}
                      onChange={(e) => setMethod(e.target.value)}
                    >
                      <option>Email</option>
                      <option>WhatsApp</option>
                      <option>Phone</option>
                    </select>
                  </label>
                  {method !== "Email" && (
                    <label className="full-width">
                      Your {method === "WhatsApp" ? "WhatsApp" : "phone"} number{" "}
                      <span>*</span>
                      <input
                        required
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="Include your country code"
                        minLength={7}
                        maxLength={30}
                      />
                    </label>
                  )}
                  <label className="full-width">
                    A little about your project <span>*</span>
                    <textarea
                      name="message"
                      required
                      minLength={20}
                      maxLength={5000}
                      rows={5}
                      defaultValue={
                        params.get("project")
                          ? "I’m interested in a project similar to " +
                            params.get("project") +
                            ". "
                          : ""
                      }
                      placeholder="What would you like to build or improve? Share your goals, current challenges and any timeline."
                    />
                  </label>
                </div>
                <p className="privacy-note">
                  Your details are used to respond to this inquiry and stored
                  through Netlify Forms. Please don’t include passwords or
                  sensitive personal data.
                </p>
                {status === "error" && (
                  <p role="alert" className="form-error">
                    <AlertCircle size={18} />
                    {error}
                  </p>
                )}
                <button
                  className="button submit-button"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <LoaderCircle className="spin" size={17} />
                      Sending your inquiry…
                    </>
                  ) : (
                    <>
                      Send Project Inquiry <Send size={16} />
                    </>
                  )}
                </button>
                <span className="small muted form-required">
                  * Required fields
                </span>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
export function NotFound() {
  return (
    <section className="page-intro not-found">
      <div className="container">
        <div className="eyebrow">404 / A SMALL DETOUR</div>
        <h1>
          This page hasn’t
          <br />
          been <em>built here.</em>
        </h1>
        <p>Let’s get you back to something useful.</p>
        <Button to="/">Return Home</Button>
      </div>
    </section>
  );
}
