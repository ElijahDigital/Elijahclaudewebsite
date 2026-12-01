import fs from "node:fs";
import { loadEnv } from "vite";
const env = loadEnv("production", process.cwd(), "VITE_");
import path from "node:path";
const origin = (env.VITE_SITE_URL || process.env.URL || "").replace(
  /\/$/,
  "",
);
const pages = [
  [
    "",
    "AI Solutions Developer",
    "AI-powered applications, intelligent voice agents and business automation by Elijah Adio.",
  ],
  [
    "about",
    "About Elijah Adio",
    "Meet Elijah Adio, an AI Solutions Developer and Full-Stack Engineer building practical digital products.",
  ],
  [
    "services",
    "AI & Development Services",
    "Explore AI applications, voice receptionists, full-stack development, AI-assisted development and business automation.",
  ],
  [
    "portfolio",
    "Concept Portfolio",
    "Explore 30 clearly labelled concept studies in AI, voice agents, SaaS, websites and automation.",
  ],
  [
    "contact",
    "Start a Project",
    "Discuss your next website, AI application or automation project with Elijah Adio.",
  ],
];
const template = fs.readFileSync("dist/index.html", "utf8");
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const [slug, title, desc] of pages) {
  const url = origin ? origin + "/" + slug : "";
  const meta = `<meta property="og:type" content="website"/><meta property="og:title" content="${escape(title)} | Elijah Adio"/><meta property="og:description" content="${escape(desc)}"/><meta property="og:image" content="${origin}/images/social-card.jpg"/><meta name="twitter:card" content="summary_large_image"/>${url ? `<link rel="canonical" href="${url}"/><meta property="og:url" content="${url}"/>` : ""}<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: "Elijah Adio", jobTitle: "AI Solutions Developer and Full-Stack Engineer", ...(origin ? { url: origin } : {}), sameAs: ["https://www.upwork.com/freelancers/~016a06b9128a6c3695", "https://www.fiverr.com/kellly_mary0"] })}</script>`;
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${title} | Elijah Adio</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/,
      `<meta name="description" content="${escape(desc)}"/>`,
    )
    .replace("</head>", meta + "</head>");
  const out = slug ? path.join("dist", slug, "index.html") : "dist/index.html";
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}
fs.writeFileSync(
  "dist/404.html",
  template.replace("</head>", '<meta name="robots" content="noindex"/></head>'),
);
fs.writeFileSync(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\n${origin ? "Sitemap: " + origin + "/sitemap.xml\n" : ""}`,
);
fs.writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${origin ? pages.map(([slug]) => `<url><loc>${escape(origin + "/" + slug)}</loc></url>`).join("") : ""}</urlset>`,
);
if (!origin)
  console.log(
    "SEO: set VITE_SITE_URL (or Netlify URL) for canonical URLs and sitemap entries.",
  );

