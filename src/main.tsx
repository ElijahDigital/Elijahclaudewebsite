import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Header, Footer, FloatingLinks } from "./components/ui";
import Chatbot from "./components/Chatbot";
import Home from "./pages/Home";
import { About, Services, Portfolio, Contact, NotFound } from "./pages/Pages";
import "./styles/main.css";
const titles: Record<string, string> = {
  "/": "AI Solutions Developer",
  "/about": "About Elijah",
  "/services": "AI & Development Services",
  "/portfolio": "Concept Portfolio",
  "/contact": "Start a Project",
};
function PageEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title =
      (titles[pathname.replace(/\/$/, "") || "/"] || "Page Not Found") +
      " | Elijah Adio";
    if (hash) {
      const timer = setTimeout(
        () =>
          document
            .getElementById(hash.slice(1))
            ?.scrollIntoView({ behavior: "smooth" }),
        80,
      );
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
  }, [pathname, hash]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.06 },
    );
    document
      .querySelectorAll(".section-heading,.service-card,.values-grid>div")
      .forEach((el) => {
        el.classList.add("reveal");
        observer.observe(el);
      });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
function App() {
  return (
    <BrowserRouter>
      <PageEffects />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingLinks />
      <Chatbot />
    </BrowserRouter>
  );
}
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
