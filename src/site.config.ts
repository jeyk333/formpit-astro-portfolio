// Everything you'd change to make this portfolio yours lives here.
export const site = {
  name: "Sam Lee",
  role: "Frontend developer",
  title: "Sam Lee · Frontend developer",
  description: "Frontend developer building fast, accessible web apps with TypeScript, React and Astro.",
  email: "sam@example.com",
  location: "Lisbon, open to remote",
  links: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],

  hero: {
    eyebrow: "Open to new roles and freelance work",
    heading: "I build fast, accessible web apps.",
    text: "Frontend developer with six years of experience in TypeScript, React and Astro. I care about performance, good defaults and interfaces that just work.",
    primary: "Get in touch",
    secondary: "See my work",
  },

  projects: [
    {
      title: "Trailhead",
      text: "Offline-first hiking planner with map caching and route sharing. Loads in under a second on 3G.",
      tags: ["Astro", "TypeScript", "IndexedDB"],
      href: "https://example.com",
    },
    {
      title: "Ledger UI",
      text: "Component library for a fintech dashboard: 40 components, full keyboard support and dark mode.",
      tags: ["React", "Storybook", "CSS"],
      href: "https://example.com",
    },
    {
      title: "Pace",
      text: "A tiny habit tracker that syncs across devices without an account, using end-to-end encrypted links.",
      tags: ["SvelteKit", "Web Crypto"],
      href: "https://example.com",
    },
  ],

  experience: [
    { years: "2023 to now", role: "Senior frontend developer", place: "Northwind", text: "Lead the design system and the move from a single-page app to Astro islands." },
    { years: "2020 to 2023", role: "Frontend developer", place: "Brightline", text: "Built the customer dashboard and cut page load time by 60%." },
    { years: "2018 to 2020", role: "Web developer", place: "Freelance", text: "Marketing sites and small web apps for startups and local businesses." },
  ],

  contact: {
    heading: "Say hello",
    text: "Have a role, a project or a question? Send a message and I'll reply by email.",
    reasons: ["Job opportunity", "Freelance project", "Collaboration", "Just saying hi"],
  },

  // Your Formpit form id: the last part of your endpoint, https://formpit.com/f/<form id>.
  // Set it as PUBLIC_FORMPIT_FORM_ID in .env or your hosting settings.
  formpitFormId: import.meta.env.PUBLIC_FORMPIT_FORM_ID || "YOUR_FORM_ID",
};
