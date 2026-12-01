export const site = {
  name: "Elijah Adio",
  title: "AI Solutions Developer · Full-Stack Engineer",
  email: import.meta.env.VITE_CONTACT_EMAIL || "",
  url: import.meta.env.VITE_SITE_URL || "",
  phone: "+2347046653970",
  phoneDisplay: "+234 704 665 3970",
  whatsapp:
    "https://wa.me/2347046653970?text=" +
    encodeURIComponent(
      "Hello Elijah, I visited your website and would like to discuss a project with you.",
    ),
  availability: "Available for select projects",
  upwork:
    "https://www.upwork.com/freelancers/~016a06b9128a6c3695?mp_source=share",
  fiverr: "https://www.fiverr.com/kellly_mary0?public_mode=true",
  formsEnabled: import.meta.env.VITE_NETLIFY_FORMS_ENABLED === "true",
};
