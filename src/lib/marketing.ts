export const siteConfig = {
  name: "AutoFlow",
  tagline: "Automate your workflow with AutoFlow",
  description:
    "AutoFlow connects Google Drive, Slack, Discord, and Notion in one visual workflow builder. Trigger actions automatically — no code required.",
  url: process.env.NEXT_PUBLIC_URL || "https://autoflow.app",
  links: {
    github: "https://github.com/AbdullahSheikh7",
    linkedin: "https://linkedin.com/in/AbdullahSalahuddin",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@autoflow.app",
  },
};

export type PricingPlan = {
  name: string;
  price: string;
  cadence: string;
  credits: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    credits: "10 credits / month",
    description: "Perfect for trying your first automation.",
    features: [
      "10 automation credits every month",
      "Unlimited workflow drafts",
      "Google Drive, Slack, Discord & Notion",
      "Visual drag-and-drop editor",
      "Community support",
    ],
    cta: "Start for free",
  },
  {
    name: "Pro",
    price: "$29.99",
    cadence: "per month",
    credits: "100 credits / month",
    description: "For small teams running automations every day.",
    features: [
      "100 automation credits every month",
      "Everything in Free",
      "Multi-step flows with Slack, Discord, Notion & waits",
      "Priority email support",
      "Credit usage tracking",
    ],
    cta: "Start with Pro",
    highlighted: true,
  },
  {
    name: "Unlimited",
    price: "$99.99",
    cadence: "per month",
    credits: "Unlimited credits",
    description: "For teams that automate everything.",
    features: [
      "Unlimited automation credits",
      "Everything in Pro",
      "Priority email support",
      "Early access to new integrations",
    ],
    cta: "Go Unlimited",
  },
];

export type Feature = {
  icon:
    | "workflow"
    | "zap"
    | "branch"
    | "plug"
    | "credit"
    | "shield";
  title: string;
  description: string;
  className?: string;
};

export const features: Feature[] = [
  {
    icon: "workflow",
    title: "Visual workflow builder",
    description:
      "Drag triggers and actions onto an infinite canvas, connect them, and see your automation exactly as it runs. No scripts, no YAML.",
    className: "md:col-span-2",
  },
  {
    icon: "zap",
    title: "Event-driven triggers",
    description:
      "Google Drive webhooks start your flow the moment a file changes — no polling, no cron jobs to babysit.",
  },
  {
    icon: "branch",
    title: "Multi-step logic",
    description:
      "Chain actions, add waits, and build flows that match how your team actually works.",
  },
  {
    icon: "plug",
    title: "Native integrations",
    description:
      "Google Drive, Slack, Discord, and Notion are first-class citizens — connect once and reuse everywhere.",
  },
  {
    icon: "credit",
    title: "Predictable credits",
    description:
      "One credit per workflow run. Track usage in real time and upgrade only when you need more.",
  },
  {
    icon: "shield",
    title: "Secure OAuth connections",
    description:
      "Authenticate with each provider directly. AutoFlow never asks for your passwords, and tokens stay scoped.",
  },
];

export const steps = [
  {
    number: "01",
    title: "Connect your tools",
    description:
      "Authorize Google Drive, Slack, Discord, or Notion in a couple of clicks. Connections are reused across every workflow.",
  },
  {
    number: "02",
    title: "Design the flow",
    description:
      "Drop a trigger on the canvas, add the actions you need, and wire them together in the visual editor.",
  },
  {
    number: "03",
    title: "Publish and relax",
    description:
      "Hit publish. AutoFlow listens for events, runs your flow, and keeps a credit count so there are no surprises.",
  },
];

export type Integration = {
  name: string;
  role: "Trigger" | "Action";
  status: "live" | "soon";
  description: string;
  bullets: string[];
  image?: string;
};

export const integrations: Integration[] = [
  {
    name: "Google Drive",
    role: "Trigger",
    status: "live",
    description:
      "Listen to a Drive folder and kick off a workflow whenever files are added, updated, or removed.",
    bullets: [
      "Drive-wide change detection",
      "Supports shared drives",
      "Automatic webhook renewal",
    ],
    image: "/googleDrive.png",
  },
  {
    name: "Slack",
    role: "Action",
    status: "live",
    description:
      "Send messages to any channel your bot can access, with dynamic content from the triggering event.",
    bullets: [
      "Pick channels from your workspace",
      "Custom message templates",
      "Bot-based, scoped access",
    ],
    image: "/slack.png",
  },
  {
    name: "Discord",
    role: "Action",
    status: "live",
    description:
      "Post messages into a Discord channel through a webhook — perfect for community and team alerts.",
    bullets: [
      "Webhook-based delivery",
      "Per-server configuration",
      "Rich message content",
    ],
    image: "/discord.png",
  },
  {
    name: "Notion",
    role: "Action",
    status: "live",
    description:
      "Create pages in a Notion database automatically, so your docs stay in sync with what happens elsewhere.",
    bullets: [
      "Database page creation",
      "Page creation with your content",
      "Workspace-scoped access",
    ],
    image: "/notion.png",
  },
];

export const roadmapIntegrations = [
  { name: "Email", description: "Send transactional email as a flow action." },
  { name: "AI", description: "Summarize, classify, and draft with an AI step." },
  { name: "Custom Webhook", description: "Call any HTTP endpoint in a flow." },
  { name: "Google Calendar", description: "Create events and invites automatically." },
];

export type Template = {
  title: string;
  category: string;
  description: string;
  trigger: string;
  actions: string[];
};

export const templates: Template[] = [
  {
    title: "New Drive file → Slack alert",
    category: "Team notifications",
    description:
      "Post a message in your team channel whenever a new file lands in a shared Drive folder.",
    trigger: "Google Drive",
    actions: ["Slack"],
  },
  {
    title: "Drive upload → Notion page",
    category: "Knowledge base",
    description:
      "Create a page in your Notion database for every new upload so nothing gets lost.",
    trigger: "Google Drive",
    actions: ["Notion"],
  },
  {
    title: "Client file → Discord ping",
    category: "Community",
    description:
      "Notify your Discord server when a client drops a new file into the shared folder.",
    trigger: "Google Drive",
    actions: ["Discord"],
  },
  {
    title: "Drive change → Slack + Notion",
    category: "Operations",
    description:
      "Alert the team and log the change in Notion in a single multi-step workflow.",
    trigger: "Google Drive",
    actions: ["Slack", "Notion"],
  },
  {
    title: "New deliverable → Discord + Notion",
    category: "Client work",
    description:
      "Announce a deliverable and archive its details automatically.",
    trigger: "Google Drive",
    actions: ["Discord", "Notion"],
  },
  {
    title: "Daily folder digest",
    category: "Reporting",
    description:
      "Use a wait step to batch Drive updates before sending a summary.",
    trigger: "Google Drive",
    actions: ["Wait", "Slack"],
  },
];

export const faqs = [
  {
    question: "Do I need to know how to code?",
    answer:
      "No. AutoFlow is a visual editor: you drag a trigger and actions onto a canvas and connect them. If you can use a flowchart, you can build a workflow.",
  },
  {
    question: "What counts as a credit?",
    answer:
      "One workflow run uses one credit. Free includes 10 credits per month, Pro includes 100, and Unlimited has no cap. Drafting and editing workflows does not use credits.",
  },
  {
    question: "Which tools can I connect today?",
    answer:
      "Google Drive works as a trigger, and Slack, Discord, and Notion work as actions. Email, AI, custom webhooks, and Google Calendar are on the roadmap.",
  },
  {
    question: "How do Google Drive triggers work?",
    answer:
      "AutoFlow subscribes to changes in your Drive account using Google's push notifications. When something changes, your published workflows run automatically.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Connections use each provider's OAuth or webhook flow. AutoFlow stores only the tokens needed to run your workflows and never asks for your passwords.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Subscriptions are handled by Stripe and can be cancelled from the billing page. You keep access until the end of the current period.",
  },
  {
    question: "Can I try paid features before upgrading?",
    answer:
      "Every account starts on Free with 10 credits, so you can build and run real workflows before choosing a paid plan.",
  },
  {
    question: "Do you offer support?",
    answer:
      "Free accounts get community support. Pro and Unlimited include priority support.",
  },
];
