export type ServiceItem = {
  title: string;
  description: string;
  bullets: string[];
  icon: "robot" | "chart" | "youtube" | "link" | "brain";
  slug: string;
};

export const services: ServiceItem[] = [
  {
    title: "AI Automation Systems",
    slug: "ai-automation",
    description: "Automate your funnels, ops, and support with reliable AI agents and workflows.",
    bullets: [
      "Lead capture + enrichment",
      "CRM + inbox automations",
      "Agentic chat + helpdesk",
    ],
    icon: "robot",
  },
  {
    title: "Performance Marketing",
    slug: "digital-marketing",
    description: "Profitable growth with full‑funnel ads, CRO, and analytics instrumentation.",
    bullets: [
      "Full-funnel build + tracking",
      "Meta/Google/YouTube ads",
      "Offer + landing page CRO",
    ],
    icon: "chart",
  },
  {
    title: "YouTube Automation",
    slug: "youtube-automation",
    description: "Research → scripts → edits → publish. Ship more videos with the same team.",
    bullets: [
      "Topic mining + briefs",
      "Script + AI B‑roll",
      "Posting + analytics",
    ],
    icon: "youtube",
  },
  {
    title: "Affiliate/Growth Partnerships",
    slug: "affiliate-marketing",
    description: "Launch and scale partner programs with clean tracking and activation.",
    bullets: [
      "Program setup",
      "Partner recruitment",
      "Creative + payouts",
    ],
    icon: "link",
  },
  {
    title: "AI Strategy Consulting",
    slug: "consulting",
    description: "Make the right AI bets: stack, guardrails, and a clear implementation plan.",
    bullets: [
      "Architecture + tools",
      "Ops & training",
      "Security & guardrails",
    ],
    icon: "brain",
  },
];


