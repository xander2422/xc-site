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
      "Freelance marketing and AI agents. Systems that help businesses grow, proven across 15+ industries.",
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
      { value: "100+", label: "clients" },
      { value: "15+", label: "industries" },
    ],
  },

  clients: [
    "Harris Ranch Farms",
    "Monochrome Tattoo Studio",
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
      year: "2021",
      title: "The first commission",
      size: "full",
      body: "A $13.99 affiliate commission in high school. Small, but proof the model worked.",
    },
    {
      id: "camera",
      year: "2022",
      title: "The first camera",
      size: "full",
      body: "Funded my first camera with mental hospital overtime, then left to freelance full-time.",
    },
    {
      id: "valley",
      year: "2023",
      title: "Building the client base",
      size: "full",
      body: "Cold outreach to local businesses led to Monochrome Tattoo and Madera Community College.",
      stats: [
        { value: "100+", label: "clients" },
        { value: "15+", label: "industries" },
      ],
    },
    {
      id: "fresno",
      year: "2024",
      title: "Full-funnel marketing",
      size: "full",
      body: "Expanded from video into funnels, web, paid ads and SEO for clients across Fresno.",
    },
    {
      id: "harris-ranch",
      year: "2025",
      title: "Full circle",
      size: "full",
      body: "Produced the whiskey brand launch for Harris Ranch, where I'd started as a busser at 15.",
    },
    {
      id: "san-diego",
      year: "2025",
      title: "San Diego",
      size: "full",
      body: "Moved to San Diego with my girlfriend and our two cats to start the next chapter.",
    },
    {
      id: "creative-electron",
      year: "2026",
      title: "Creative Electron",
      size: "full",
      body: "Led short-form content for an X-ray technology company serving Apple, SpaceX and LEGO.",
    },
    {
      id: "revvoo",
      year: "2026",
      title: "Revvoo",
      size: "short",
      body: "Launched a mobile-mechanic marketplace in 30 days. It processed real jobs before closing.",
    },
    {
      id: "now",
      year: "Now",
      title: "Hero Ink & Nightshift",
      size: "full",
      body: "Running marketing and sales for Hero Ink, and building AI agents through Nightshift.",
      stats: [
        { value: "$300K", label: "revenue for Hero Ink" },
        { value: "$20K", label: "in ad spend" },
      ],
    },
  ],

  // A single big line between the journey and services, for breathing room
  statement: { lead: "Marketing that's measured,", em: "not guessed." },

  services: [
    { title: "Growth strategy", body: "Full-funnel plans that grow predictably." },
    { title: "Paid advertising", body: "Ads built for ROI, not vanity." },
    { title: "Funnels & systems", body: "Funnels and automation that close leads." },
    { title: "Brand & web", body: "Sites and brands that look premium and convert." },
    { title: "AI agents", body: "Agents built and run by Nightshift." },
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
