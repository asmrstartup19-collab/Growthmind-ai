export type CaseStudy = {
  title: string;
  metric: string;
  summary: string;
  description: string;
  details: string[];
  slug: string;
  industry: string;
  image?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    title: "E-commerce DTC Brand",
    slug: "ecom-dtc",
    metric: "+72% ROAS",
    industry: "E-commerce",
    summary: "AI creative iteration and offer positioning transformed their marketing performance.",
    description: "A fast-growing direct-to-consumer brand struggled with creative fatigue and inconsistent ad performance. We implemented an AI-powered creative testing system that analyzed top performers and generated new variations automatically. Combined with dynamic offer positioning based on customer segments, we achieved a 72% increase in return on ad spend.",
    details: [
      "Trained an LLM on top-performers to suggest hooks and messaging",
      "Automated creative testing across 12 variants per week",
      "Aligned offer positioning to customer segments with dynamic pricing",
      "Reduced creative development time by 60%",
      "Increased conversion rate by 34% through personalized offers",
    ],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
  },
  {
    title: "B2B SaaS Platform",
    slug: "b2b-saas",
    metric: "-38% CAC",
    industry: "SaaS",
    summary: "Qualification bots and outbound enrichment dramatically improved lead quality and reduced costs.",
    description: "A B2B SaaS company was spending too much on low-quality leads. We deployed AI-powered qualification bots that engaged website visitors and routed qualified demos, while enriching leads with firmographic data. The result was a 38% reduction in customer acquisition cost and a 41% reduction in SDR time spent on unqualified leads.",
    details: [
      "Deployed website concierge bot for demo routing and qualification",
      "Enriched leads with firmographics via API integrations",
      "Reduced SDR time by 41% with auto-prioritization",
      "Improved lead-to-customer conversion by 28%",
      "Automated follow-up sequences based on lead behavior",
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
  },
  {
    title: "Content Creator & Influencer",
    slug: "creator",
    metric: "5x Output",
    industry: "Content Creation",
    summary: "YouTube scripting and editing automation pipeline increased content production 5x without additional team members.",
    description: "A popular content creator was struggling to scale their YouTube channel due to time-consuming scripting and editing. We built a complete automation pipeline that mined topics from audience queries, generated scripts with consistent style, and automated asset creation and captioning. This enabled 5x more content output with the same team.",
    details: [
      "Topic mining from audience queries and trending topics",
      "Script drafts with style guardrails and brand voice",
      "Auto assets generation and captioning for short-form content",
      "Automated publishing schedule and thumbnail creation",
      "Analytics dashboard for performance tracking",
    ],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800",
  },
  {
    title: "E-learning Platform",
    slug: "elearning-platform",
    metric: "+145% Enrollment",
    industry: "Education",
    summary: "Marketing automation and personalized email campaigns drove massive enrollment growth.",
    description: "An online education platform needed to scale their marketing efforts to reach more students. We implemented automated email marketing campaigns with personalization, built nurture sequences for course discovery, and created a referral program. This resulted in 145% increase in course enrollments and 23% improvement in student retention.",
    details: [
      "Automated email marketing with AI-powered personalization",
      "Course recommendation engine based on student interests",
      "Nurture sequences for abandoned cart recovery",
      "Referral program with automated tracking and payouts",
      "Dynamic content based on student progress and preferences",
    ],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
  },
  {
    title: "Healthcare Technology Company",
    slug: "healthcare-tech",
    metric: "+89% Patient Engagement",
    industry: "Healthcare",
    summary: "Patient communication automation improved engagement and reduced no-shows significantly.",
    description: "A healthcare technology company needed to improve patient communication and reduce appointment no-shows. We automated appointment reminders, follow-up care instructions, and health check-ins. The system also provided personalized health tips based on patient conditions, resulting in 89% increase in patient engagement and 42% reduction in no-shows.",
    details: [
      "Automated appointment reminders via SMS and email",
      "Personalized follow-up care instructions",
      "Health check-in automation with AI responses",
      "Reduced no-shows by 42%",
      "Improved patient satisfaction scores by 31%",
    ],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800",
  },
  {
    title: "Real Estate Agency",
    slug: "real-estate",
    metric: "+156% Lead Generation",
    industry: "Real Estate",
    summary: "AI chatbots and automated lead nurturing transformed their lead generation and conversion process.",
    description: "A real estate agency was missing opportunities due to slow response times and inconsistent lead follow-up. We implemented AI chatbots on their website that qualified leads 24/7, automated email sequences for property matches, and created personalized property recommendations. This led to 156% increase in qualified leads and 67% improvement in lead-to-meeting conversion.",
    details: [
      "AI chatbots for 24/7 lead qualification and instant responses",
      "Automated property matching based on buyer preferences",
      "Personalized email sequences with property recommendations",
      "Automated follow-up for viewing requests and inquiries",
      "CRM integration for seamless lead management",
    ],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
  },
  {
    title: "Fitness & Wellness Brand",
    slug: "fitness-wellness",
    metric: "+92% Membership Retention",
    industry: "Health & Wellness",
    summary: "Personalized automation and engagement campaigns dramatically improved membership retention.",
    description: "A fitness and wellness brand struggled with high membership churn. We created personalized workout plans, automated check-in messages, progress tracking, and engagement campaigns based on member behavior. The result was 92% improvement in membership retention and 45% increase in member referrals.",
    details: [
      "Personalized workout plans based on member goals and progress",
      "Automated check-in messages and motivation reminders",
      "Progress tracking with milestone celebrations",
      "Engagement campaigns for inactive members",
      "Referral program automation with rewards",
    ],
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800",
  },
];



