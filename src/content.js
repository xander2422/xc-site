// All visible copy for the site lives here. Components only render it.

export const TOPICS = [
  { value: "consultation", label: "Consultation ($250)" },
  { value: "marketing", label: "Marketing project" },
  { value: "agents", label: "AI agents" },
  { value: "other", label: "Something else" },
];

const content = {
  meta: {
    title: "Xander Cayetano | Freelance Marketer & Founder of Nightshift",
    description:
      "Freelance marketing and AI agents. Systems that help businesses grow, proven across 10+ industries.",
    url: "https://xandercayetano.com",
  },

  hero: {
    label: ["Marketing", "AI agents", "California"],
    firstName: "Xander",
    lastName: "Cayetano",
    intro:
      "Freelance marketer and founder of Nightshift. I build the marketing and AI systems that help businesses grow.",
    primaryCta: "Book a consultation",
    secondaryCta: "Read the journey",
    stats: [
      { value: "10–30x", label: "ROAS" },
      { value: "80+", label: "projects" },
      { value: "10+", label: "industries" },
    ],
  },

  clients: [
    "Harris Farms",
    "Creative Electron",
    "Madera Community College",
    "Milan Institute",
    "Hero Ink Tattoo",
    "Strength Valley",
  ],

  // { id, year, title, body, size: "full" | "short", stats?: [{ value, label }], videoId?: string }
  chapters: [
    {
      id: "spark",
      year: "2019",
      title: "The spark",
      size: "full",
      body: "Studying marketing, sales psychology, and what actually makes businesses grow. Not theory. Real-world, hands-on testing.",
    },
    {
      id: "consulting",
      year: "2021",
      title: "Ten industries, one playbook",
      size: "full",
      body: "Launched my consulting practice and worked with businesses across California. Funnels, ads and systems that delivered for clients in 10+ industries.",
      stats: [
        { value: "10–30x", label: "ROAS for clients" },
        { value: "80+", label: "projects launched" },
      ],
    },
    {
      id: "creative-electron",
      year: "2024",
      title: "Creative Electron & beyond",
      size: "full",
      body: "Worked with companies like Creative Electron and Harris Farms, building marketing infrastructure that drove measurable growth.",
    },
    {
      id: "revvoo",
      year: "2025",
      title: "Revvoo",
      size: "short",
      body: "A short chapter building a product from the playbook.",
    },
    {
      id: "now",
      year: "Now",
      title: "Freelance marketing & Nightshift",
      size: "full",
      body: "Freelance marketing for businesses I believe in, and building Nightshift: AI agents we build and manage for your business or personal life.",
    },
  ],

  services: [
    { title: "Growth strategy", body: "Full-funnel marketing strategy designed to attract, convert, and retain customers predictably." },
    { title: "Paid advertising", body: "High-performance ad campaigns across Meta, Google, and beyond. Built for ROI, not vanity metrics." },
    { title: "Funnels & systems", body: "End-to-end sales funnels, automation, and CRM systems that turn leads into revenue." },
    { title: "Brand & web", body: "Websites, landing pages, and brand identities that look premium and convert." },
    { title: "AI agents", body: "Through Nightshift, we build and manage AI agents for your business or personal life." },
  ],

  // Owner fills these in. Empty channelId hides the Videos section.
  youtube: { channelId: "UCrTgKY6e1lGG0GnbpQuazKw", channelUrl: "https://www.youtube.com/@xandercayetano" },

  consulting: {
    label: "Consulting",
    title: "Pick my brain.",
    body: "Real, actionable advice from someone who's done it. Honest feedback and a clear plan for your next move.",
    offer: "1-on-1 strategy call",
    detail: "60 minutes · Video call",
    price: "$250",
    bullets: [
      "Growth strategy tailored to your business",
      "Funnel & campaign audit",
      "Ad spend optimization",
      "Clear action plan you can execute immediately",
    ],
    steps: [
      "Send a request with the form below.",
      "I reply within a day with available times and a payment link.",
      "We meet for 60 minutes and you leave with a plan.",
    ],
    cta: "Request a session",
  },

  faq: [
    {
      q: "How soon can I see results?",
      a: "Most clients start seeing traction within the first 30-60 days. The timeline depends on your industry, budget, and how aggressively we move, but I don't waste time. Every system is built to produce results fast.",
    },
    {
      q: "What makes you different from agencies?",
      a: "Agencies sell you a package and hand you off to a junior. I build custom systems based on what your business actually needs. No fluff, no filler, no 6-month contracts with nothing to show for it.",
    },
    {
      q: "Who is this consultation for?",
      a: "Founders, business owners, and marketing leaders who are tired of guessing and want a clear, actionable plan to grow. If you're serious about results, this is for you.",
    },
    {
      q: "What is Nightshift?",
      a: "Nightshift is the company I'm building. We design, build and manage AI agents that take work off your plate, for your business or your personal life.",
    },
  ],

  contact: {
    label: "Contact",
    title: "The next chapter could include you.",
    body: "Request a strategy call, ask about a project or AI agents, or just say hi. Every message comes straight to me.",
    consultNote: "For consultations, I'll reply within a day with available times and a payment link. You're not charged until we pick a time.",
    submit: "Send message",
    success: "Thanks, I'll get back to you within a day or two.",
    error: "Something went wrong sending your message.",
    fallbackEmail: "", // owner fills in
  },

  socials: [
    { name: "YouTube", url: "https://www.youtube.com/@xandercayetano" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/xander-cayetano-8a39381b3" },
    { name: "Instagram", url: "https://www.instagram.com/xander_cayetano/" },
  ],
};

export default content;
