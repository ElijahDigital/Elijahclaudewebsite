export interface Service {
  id: string;
  title: string;
  short: string;
  benefit: string;
  problem: string;
  deliverables: string[];
  tools: string[];
  application: string;
}
export const services: Service[] = [
  {
    id: "ai-apps",
    title: "AI Websites & Applications",
    short: "Intelligent products built around the way your business works.",
    benefit: "Turn a complex idea into an intuitive digital product.",
    problem:
      "Your team needs a purpose-built product that connects business data with useful AI capabilities.",
    deliverables: [
      "AI-powered websites and SaaS platforms",
      "Custom dashboards and business portals",
      "AI integrations with human review",
    ],
    tools: ["React", "Next.js", "OpenAI", "Supabase"],
    application:
      "A customer portal that answers questions from your approved knowledge base.",
  },
  {
    id: "voice-ai",
    title: "AI Voice Agents & Receptionists",
    short: "A helpful first conversation, even when your team is busy.",
    benefit: "Capture enquiries and simplify appointment booking.",
    problem:
      "Missed calls and repetitive enquiries interrupt your team and leave opportunities waiting.",
    deliverables: [
      "Inbound receptionists and outbound agents",
      "Appointment scheduling and lead qualification",
      "Call routing and customer support handoff",
    ],
    tools: ["Voice APIs", "OpenAI", "Calendar APIs", "CRM integrations"],
    application:
      "A receptionist that checks availability and routes complex calls to a person.",
  },
  {
    id: "ai-agents",
    title: "AI Agents & Intelligent Automation",
    short: "Purposeful assistants that turn information into action.",
    benefit: "Give your team more time for work that matters.",
    problem:
      "Your people spend time searching documents, answering repeated questions and moving data between systems.",
    deliverables: [
      "AI assistants and customer chatbots",
      "Workflow agents with approval checkpoints",
      "Intelligent document and data processing",
    ],
    tools: ["OpenAI", "Claude", "n8n", "APIs"],
    application:
      "An assistant that extracts enquiry details and prepares a CRM record for review.",
  },
  {
    id: "full-stack",
    title: "Full-Stack Web Development",
    short: "From the interface to the infrastructure. Built to work together.",
    benefit: "A reliable foundation for your next stage of growth.",
    problem:
      "Disconnected interfaces, data and integrations make your application difficult to improve.",
    deliverables: [
      "Responsive React and Next.js applications",
      "Authentication, databases and APIs",
      "Payment integration and business dashboards",
    ],
    tools: [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Stripe",
    ],
    application:
      "A subscription application with account management and a secure customer workspace.",
  },
  {
    id: "vibe-coding",
    title: "Vibe Coding & AI-Assisted Development",
    short: "Move from promising prototype to polished, working product.",
    benefit: "Build momentum without leaving technical gaps behind.",
    problem:
      "Your AI-built prototype needs debugging, stronger architecture or help reaching deployment.",
    deliverables: [
      "AI-assisted MVP development",
      "Lovable and Base44 troubleshooting",
      "Existing project improvements and deployment",
    ],
    tools: ["Lovable", "Base44", "Cursor", "Replit", "Bolt.new", "v0"],
    application:
      "Repair a broken authentication flow and prepare an MVP for real users.",
  },
  {
    id: "automation",
    title: "Business Automation & CRM",
    short: "Connected tools. Clearer workflows. Less repetitive work.",
    benefit: "Keep leads and operations moving with less manual effort.",
    problem:
      "Manual follow-ups and disconnected tools make it difficult to track leads and maintain consistent processes.",
    deliverables: [
      "CRM setup and lead management",
      "Email and sales workflow automation",
      "API integrations, monitoring and handoffs",
    ],
    tools: ["GoHighLevel", "n8n", "Make.com", "Zapier"],
    application:
      "Route an incoming enquiry into your CRM and schedule a personalised follow-up.",
  },
];
export const values = [
  [
    "Business-first problem solving",
    "Start with the outcome, then choose the technology that supports it.",
  ],
  [
    "AI-driven innovation",
    "Use intelligence where it adds practical value to your product or workflow.",
  ],
  [
    "End-to-end development",
    "Connect thoughtful interfaces with the systems working behind them.",
  ],
  [
    "Technical troubleshooting",
    "Find the root cause and turn a fragile workflow into a dependable one.",
  ],
  [
    "Scalable, maintainable solutions",
    "Create clear foundations that can evolve as your business grows.",
  ],
  [
    "Clear communication",
    "Stay aligned with transparent decisions, useful updates and collaboration.",
  ],
];
export const process = [
  ["Discover", "Understand your goals, users and the problem worth solving."],
  ["Design", "Map the experience, technical approach and a clear scope."],
  ["Develop", "Build the product and connect the systems it depends on."],
  ["Refine", "Test real journeys, resolve issues and optimise the details."],
  ["Launch", "Deploy with documentation and an agreed support plan."],
];
export const technologies: Record<string, string[]> = {
  "AI development": ["OpenAI", "Claude"],
  "AI-assisted development": [
    "Lovable",
    "Base44",
    "Cursor",
    "Replit",
    "Bolt.new",
    "v0",
  ],
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  Backend: ["Node.js", "REST APIs"],
  Databases: ["Supabase", "PostgreSQL", "Firebase"],
  Automation: ["n8n", "Make.com", "Zapier"],
  CRM: ["GoHighLevel"],
  "APIs & payments": ["Webhooks", "Stripe"],
  Deployment: ["Netlify", "Vercel", "Cloudflare"],
  "Version control": ["GitHub"],
};
export const industries = [
  ["Real estate", "Property enquiries and viewing coordination"],
  ["E-commerce", "Product discovery and customer assistance"],
  ["Professional services", "Intake, scheduling and client portals"],
  [
    "Healthcare administration",
    "Administrative enquiries and appointment routing",
  ],
  ["Education", "Learning portals and course assistance"],
  ["Marketing agencies", "Lead capture and connected reporting"],
  ["SaaS businesses", "Onboarding and subscription experiences"],
  ["Customer support", "Knowledge assistants and human handoffs"],
  ["Startups", "MVPs and product validation"],
  ["Local services", "Booking, call handling and follow-ups"],
];
export const faqs = [
  [
    "What services do you offer?",
    "I build AI-powered applications, voice agents, intelligent assistants, full-stack websites and connected business automations. I also help improve and debug AI-assisted projects.",
  ],
  [
    "Can you build an AI-powered website?",
    "Yes. We can combine a modern website with AI search, recommendations, a knowledge assistant or other features that support your business goals.",
  ],
  [
    "Can you develop custom AI agents?",
    "Yes. An agent can work with your approved knowledge and connected systems, with clear boundaries and human approval where needed.",
  ],
  [
    "Can you build AI voice receptionists?",
    "Yes. We can scope call handling, appointment scheduling, lead qualification and handoff to your team. Platform costs and operating requirements are discussed during discovery.",
  ],
  [
    "Do you work with existing applications?",
    "Yes. I can review an existing application, diagnose issues and plan improvements or integrations.",
  ],
  [
    "Can you fix bugs in Lovable or Base44 projects?",
    "Yes. I can help troubleshoot AI-built projects, improve functionality and prepare them for deployment.",
  ],
  [
    "Can you integrate Supabase?",
    "Yes. Supabase can support authentication, PostgreSQL data and storage, with access rules designed for your application.",
  ],
  [
    "Can you automate business workflows?",
    "Yes. I use tools such as n8n, Make.com, Zapier and GoHighLevel to connect processes and reduce repetitive work.",
  ],
  [
    "Do you work with international clients?",
    "Yes. I welcome remote collaborations with businesses, startups and agencies internationally. We agree on communication and milestones at the start.",
  ],
  [
    "How can I start a project?",
    "Share your idea through the project form, WhatsApp, Upwork or Fiverr. Include your goals, current tools and any timeline so we can discuss the right next step.",
  ],
];
export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  category: string;
  photo?: string;
  source?: string;
  published: boolean;
}
// Replace this explicitly empty placeholder with an authentic, permission-approved review.
export const testimonials: Testimonial[] = [
  {
    name: "",
    role: "",
    company: "",
    quote: "",
    category: "",
    published: false,
  },
];
