import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, X, Send, ArrowUpRight, Phone } from "lucide-react";
import { site } from "../config/site";
import { services, faqs, process, technologies } from "../data/content";
export function answerQuestion(raw: string): {
  text: string;
  link?: string;
  label?: string;
} {
  const q = raw.toLowerCase();
  if (/contact|talk|whatsapp|phone|email/.test(q))
    return {
      text: "You can reach Elijah directly on WhatsApp or by phone. To share your name, contact details and project goals, use the project inquiry form. Nothing is sent from this chat.",
      link: "/contact",
      label: "Share project details",
    };
  if (/portfolio|examples|projects|work samples/.test(q))
    return {
      text: "Explore 30 clearly labelled concept studies covering AI applications, voice systems, websites and automation. These illustrate proposed solutions, not completed client engagements.",
      link: "/portfolio",
      label: "Explore the portfolio",
    };
  if (/process|steps|how.*work/.test(q))
    return {
      text: process.map(([n, d], i) => `${i + 1}. ${n}: ${d}`).join("\n"),
    };
  if (/price|cost|budget|timeline|long/.test(q))
    return {
      text: "Scope, integrations and complexity determine the budget and timeline. Share your requirements with Elijah for an individual estimate; I cannot quote or promise availability.",
      link: "/contact",
      label: "Discuss scope and budget",
    };
  if (/technolog|stack|tools|react|supabase|base44|lovable/.test(q))
    return {
      text:
        "Elijah works with " +
        Object.values(technologies).flat().join(", ") +
        ". The stack is chosen around your project, existing systems and maintenance needs.",
      link: "/services",
      label: "Explore technical services",
    };
  if (/voice|reception|call/.test(q))
    return {
      text:
        services[1].short +
        " Typical capabilities include " +
        services[1].deliverables.join(", ") +
        ".",
      link: "/services#voice-ai",
      label: "Explore voice AI",
    };
  if (/automat|crm|workflow|n8n|zapier/.test(q))
    return {
      text:
        services[5].problem +
        " Elijah can help with " +
        services[5].deliverables.join(", ") +
        ".",
      link: "/services#automation",
      label: "Explore automation",
    };
  if (/website|application|saas/.test(q))
    return {
      text:
        services[0].short +
        " Deliverables can include " +
        services[0].deliverables.join(", ") +
        ".",
      link: "/services#ai-apps",
      label: "Explore AI development",
    };
  if (/agent|chatbot|assistant/.test(q))
    return {
      text: services[2].short + " " + services[2].deliverables.join(", ") + ".",
      link: "/services#ai-agents",
      label: "Explore intelligent agents",
    };
  if (/recommend|need|help|discuss|idea|start/.test(q))
    return {
      text: "For missed calls, explore Voice AI. For repetitive admin, explore Automation & CRM. For a new digital product, explore AI Applications or Full-Stack Development. Share your goals in the inquiry form for a tailored recommendation.",
      link: "/contact",
      label: "Tell Elijah about your project",
    };
  if (/services|offer/.test(q))
    return {
      text: services.map((s, i) => `${i + 1}. ${s.title}`).join("\n"),
      link: "/services",
      label: "See all services",
    };
  const faq = faqs.find(([title]) =>
    title
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 4)
      .some((w) => q.includes(w)),
  );
  if (faq) return { text: faq[1], link: "/contact", label: "Ask Elijah" };
  return {
    text: "I’m a guided website assistant, so I can help with Elijah’s services, tools, portfolio, development process and contact options. For a specific question, please contact Elijah directly.",
    link: "/contact",
    label: "Contact Elijah",
  };
}
export default function Chatbot() {
  const [open, setOpen] = useState(false),
    [input, setInput] = useState(""),
    [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! Welcome to Elijah Adio’s website. I’m his AI assistant. I can help you explore his services, view his portfolio, and understand how he can help with your next project. What would you like to know?",
      link: undefined as string | undefined,
      label: undefined as string | undefined,
    },
  ]);
  const bottom = useRef<HTMLDivElement>(null),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined),
    inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy]);
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  function send(text: string) {
    if (!text.trim() || busy) return;
    setMessages((m) => [
      ...m,
      {
        role: "user",
        text: text.slice(0, 1000),
        link: undefined,
        label: undefined,
      },
    ]);
    setInput("");
    setBusy(true);
    timer.current = setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          ...answerQuestion(text),
          link: answerQuestion(text).link,
          label: answerQuestion(text).label,
        },
      ]);
      setBusy(false);
    }, 450);
  }
  return (
    <>
      <button
        className="chat-launcher"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close assistant" : "Open Elijah’s AI Assistant"}
        aria-expanded={open}
        aria-controls="assistant-panel"
      >
        {open ? <X size={22} /> : <Bot size={23} />}
        <span>{open ? "Close" : "Ask my assistant"}</span>
      </button>
      {open && (
        <section
          id="assistant-panel"
          className="chat-panel"
          aria-label="Elijah’s AI Assistant"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <header>
            <Bot />
            <div>
              <strong>Elijah’s AI Assistant</strong>
              <span>Guided answers · No live AI connection</span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close assistant">
              <X size={19} />
            </button>
          </header>
          <div className="chat-messages" role="log" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={"chat-bubble " + m.role}>
                {m.text}
                {m.link && (
                  <Link onClick={() => setOpen(false)} to={m.link}>
                    {m.label} <ArrowUpRight size={13} />
                  </Link>
                )}
              </div>
            ))}
            {busy && (
              <div className="typing" aria-label="Preparing answer">
                •••
              </div>
            )}
            <div ref={bottom} />
          </div>
          <div className="quick-replies">
            {[
              "Explore Services",
              "View Portfolio",
              "AI Voice Agents",
              "AI Website Development",
              "Discuss a Project",
              "Contact Elijah",
            ].map((q) => (
              <button disabled={busy} key={q} onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <label className="sr-only" htmlFor="chat-input">
              Your question
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              maxLength={1000}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your next project…"
            />
            <button disabled={busy || !input.trim()} aria-label="Send question">
              <Send size={18} />
            </button>
          </form>
          <div className="chat-handoff">
            <a href={site.whatsapp} target="_blank" rel="noreferrer">
              Talk to Elijah ↗
            </a>
            <a href={"tel:" + site.phone} aria-label="Call Elijah">
              <Phone size={16} />
            </a>
            {site.email && <a href={"mailto:" + site.email}>Email</a>}
          </div>
        </section>
      )}
    </>
  );
}
