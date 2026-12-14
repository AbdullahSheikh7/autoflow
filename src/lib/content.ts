export type ContentBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; description: string }[] }
  | { type: "callout"; text: string }
  | { type: "code"; code: string; language?: string };

export type DocPage = {
  slug: string;
  title: string;
  description: string;
  category: string;
  updated: string;
  blocks: ContentBlock[];
};

export const docs: DocPage[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    description:
      "Create your account, connect your first tool, and publish a workflow in under five minutes.",
    category: "Basics",
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "AutoFlow turns everyday app events into automated workflows. This guide walks you from a fresh account to a published automation.",
      },
      {
        type: "steps",
        items: [
          {
            title: "Create your account",
            description:
              "Sign up with your email or Google account. Every new account starts on the Free tier with 10 credits per month.",
          },
          {
            title: "Connect a tool",
            description:
              "Open Connections and authorize Google Drive, Slack, Discord, or Notion. You can connect them at any time and reuse them across workflows.",
          },
          {
            title: "Build your first workflow",
            description:
              "Create a workflow, drag a trigger onto the canvas, add an action, and connect the two nodes.",
          },
          {
            title: "Publish",
            description:
              "Press Publish in the editor. AutoFlow now listens for the trigger and runs your flow automatically.",
          },
        ],
      },
      {
        type: "callout",
        text: "You can save and edit a workflow as many times as you like. Credits are only used when a published workflow actually runs.",
      },
      {
        type: "h2",
        text: "What to automate first",
      },
      {
        type: "p",
        text: "Start with a notification: a new file in Google Drive sending a Slack or Discord message. It is simple, immediately useful, and easy to verify end to end.",
      },
    ],
  },
  {
    slug: "core-concepts",
    title: "Core concepts",
    description:
      "Workflows, triggers, actions, connections, and credits — the five ideas behind every AutoFlow automation.",
    category: "Basics",
    updated: "December 2026",
    blocks: [
      {
        type: "h2",
        text: "Workflows",
      },
      {
        type: "p",
        text: "A workflow is a saved canvas of nodes and connections. Each workflow has an owner, a name, a description, and a publish state. Draft workflows never run.",
      },
      {
        type: "h2",
        text: "Triggers",
      },
      {
        type: "p",
        text: "A trigger is the event that starts a workflow. Today Google Drive is the native trigger: AutoFlow subscribes to changes in your Drive and starts the flow when files change.",
      },
      {
        type: "h2",
        text: "Actions",
      },
      {
        type: "p",
        text: "Actions are what happen after the trigger fires. Native actions include Slack messages, Discord webhooks, Notion database pages, and waits.",
      },
      {
        type: "h2",
        text: "Connections",
      },
      {
        type: "p",
        text: "Connections hold the credentials for an app. Connect Slack once, for example, and every Slack action in every workflow can use that connection.",
      },
      {
        type: "h2",
        text: "Credits",
      },
      {
        type: "p",
        text: "Each workflow run consumes one credit. Your plan determines how many credits you get each month. Editing, saving, and publishing a workflow is always free.",
      },
      {
        type: "callout",
        text: "Only one trigger can be placed on a workflow for now. Add as many actions as you need after it.",
      },
    ],
  },
  {
    slug: "google-drive-trigger",
    title: "Google Drive trigger",
    description:
      "Watch a Drive folder and start workflows automatically when files change.",
    category: "Integrations",
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Google Drive is AutoFlow's native trigger. Once connected, AutoFlow subscribes to change notifications for your account and starts any published workflow when a change arrives.",
      },
      {
        type: "h2",
        text: "Connect Google Drive",
      },
      {
        type: "steps",
        items: [
          {
            title: "Authorize access",
            description:
              "Open Connections and connect Google Drive. You will be redirected to Google to approve the scopes AutoFlow needs.",
          },
          {
            title: "Listen for changes",
            description:
              "AutoFlow registers a Drive changes channel for your account and stores the channel resource so notifications can be matched back to you.",
          },
          {
            title: "Build the flow",
            description:
              "Add the Google Drive trigger to a workflow, then chain the actions that should run when a file changes.",
          },
        ],
      },
      {
        type: "h2",
        text: "What happens on a change",
      },
      {
        type: "p",
        text: "When Google sends a notification, AutoFlow looks up the matching user, loads their published workflows, and walks each flow path in order. Each completed run decrements one credit.",
      },
      {
        type: "callout",
        text: "Drive push channels expire over time. AutoFlow renews the subscription so your workflows keep running.",
      },
    ],
  },
  {
    slug: "slack-actions",
    title: "Slack actions",
    description:
      "Send messages to Slack channels from any workflow using a scoped bot connection.",
    category: "Integrations",
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Connect your Slack workspace once, then choose a channel and message template inside a workflow.",
      },
      {
        type: "h2",
        text: "Connect Slack",
      },
      {
        type: "list",
        items: [
          "Open Connections and choose Slack.",
          "Install the AutoFlow bot into your workspace.",
          "Approve the requested scopes so the bot can list channels and post messages.",
        ],
      },
      {
        type: "h2",
        text: "Choose channels",
      },
      {
        type: "p",
        text: "The editor lists the channels the bot can access. Select one or more channels for the action, then write the message template.",
      },
      {
        type: "callout",
        text: "If a channel is missing, invite the AutoFlow bot to it in Slack and refresh the channel list.",
      },
    ],
  },
  {
    slug: "discord-actions",
    title: "Discord actions",
    description:
      "Post messages into a Discord channel with a server webhook.",
    category: "Integrations",
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "Discord actions use a channel webhook. You create the webhook in Discord, connect it to AutoFlow, and reuse it in any workflow.",
      },
      {
        type: "h2",
        text: "Create a webhook",
      },
      {
        type: "steps",
        items: [
          {
            title: "Open channel settings",
            description:
              "In Discord, open the target channel's settings and go to Integrations → Webhooks.",
          },
          {
            title: "Create the webhook",
            description:
              "Create a new webhook, choose its name and channel, then copy the webhook URL.",
          },
          {
            title: "Connect it in AutoFlow",
            description:
              "Open Connections, choose Discord, and paste the webhook URL. AutoFlow stores it for your account.",
          },
        ],
      },
      {
        type: "h2",
        text: "Send a message",
      },
      {
        type: "p",
        text: "Add a Discord action to a workflow, write the message content, and publish. The message is delivered to the webhook's channel each time the flow runs.",
      },
    ],
  },
  {
    slug: "notion-actions",
    title: "Notion actions",
    description:
      "Create pages in a Notion database automatically from a workflow.",
    category: "Integrations",
    updated: "December 2026",
    blocks: [
      {
        type: "p",
        text: "The Notion action creates a new page in a database you choose. Use it to log events, archive files, or build a knowledge base from your automations.",
      },
      {
        type: "h2",
        text: "Connect Notion",
      },
      {
        type: "list",
        items: [
          "Open Connections and choose Notion.",
          "Authorize AutoFlow in the workspace you want to use.",
          "Select the database that should receive new pages.",
        ],
      },
      {
        type: "h2",
        text: "Build the page template",
      },
      {
        type: "p",
        text: "In the workflow editor, define the properties and content for the new page. Each run creates a page using that template.",
      },
      {
        type: "callout",
        text: "Make sure the AutoFlow integration has access to the database in Notion's connection settings.",
      },
    ],
  },
  {
    slug: "credits-and-billing",
    title: "Credits and billing",
    description:
      "How credits are counted, what each plan includes, and how Stripe billing works.",
    category: "Account",
    updated: "December 2026",
    blocks: [
      {
        type: "h2",
        text: "How credits work",
      },
      {
        type: "p",
        text: "A credit is consumed every time a published workflow completes a run. Building, saving, and testing drafts does not consume credits.",
      },
      {
        type: "h2",
        text: "Plans",
      },
      {
        type: "list",
        items: [
          "Free — $0, 10 credits per month.",
          "Pro — $29.99 per month, 100 credits per month.",
          "Unlimited — $99.99 per month, unlimited credits.",
        ],
      },
      {
        type: "h2",
        text: "Upgrading",
      },
      {
        type: "p",
        text: "Open Billing, choose a plan, and complete checkout with Stripe. Your tier and credit balance update as soon as checkout finishes.",
      },
      {
        type: "h2",
        text: "Cancelling",
      },
      {
        type: "p",
        text: "Subscriptions are managed by Stripe. Cancel from the billing page and keep access until the end of the current billing period.",
      },
    ],
  },
];

export const docsByCategory = () => {
  const grouped = new Map<string, DocPage[]>();
  for (const doc of docs) {
    const list = grouped.get(doc.category) ?? [];
    list.push(doc);
    grouped.set(doc.category, list);
  }
  return Array.from(grouped.entries());
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  tag: string;
  readingTime: string;
  featured?: boolean;
  blocks: ContentBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "introducing-autoflow",
    title: "Introducing AutoFlow: visual automation for the tools you already use",
    excerpt:
      "Connect Google Drive, Slack, Discord, and Notion in one canvas and let your busywork run itself.",
    date: "December 11, 2026",
    author: "Abdullah Sheikh",
    tag: "Product",
    readingTime: "4 min read",
    featured: true,
    blocks: [
      {
        type: "p",
        text: "AutoFlow started from a simple frustration: the important work kept getting buried under the small work. A file lands in Drive, someone has to tell Slack, then log it in Notion, then ping Discord. Every step is trivial. Together they eat the day.",
      },
      {
        type: "h2",
        text: "Automation should be visual",
      },
      {
        type: "p",
        text: "Most automation tools ask you to think like a developer. AutoFlow asks you to draw the process. Drag a trigger, connect actions, publish. The canvas is the workflow — not a simplified summary of one.",
      },
      {
        type: "h2",
        text: "Four integrations, deeply connected",
      },
      {
        type: "list",
        items: [
          "Google Drive reacts to file changes and starts the flow.",
          "Slack notifies the right channel.",
          "Discord reaches your community.",
          "Notion records the result in your database.",
        ],
      },
      {
        type: "h2",
        text: "Pricing that stays predictable",
      },
      {
        type: "p",
        text: "Every run costs one credit. Free includes 10 per month, Pro includes 100, and Unlimited has no cap. You always know what a flow will cost before you publish it.",
      },
      {
        type: "callout",
        text: "Create a free account and publish your first flow today — no credit card required.",
      },
    ],
  },
  {
    slug: "five-workflows-worth-automating",
    title: "Five workflows worth automating first",
    excerpt:
      "Start with the repetitive tasks that happen every week and cost you the most context switching.",
    date: "December 4, 2026",
    author: "Abdullah Sheikh",
    tag: "Guides",
    readingTime: "6 min read",
    blocks: [
      {
        type: "p",
        text: "The best first automation is not the most clever one. It is the one you will notice working. Here are five flows that pay for themselves immediately.",
      },
      {
        type: "h2",
        text: "1. New Drive file → Slack alert",
      },
      {
        type: "p",
        text: "When a client uploads a file, post a message in the project channel. No more refreshing the folder or asking whether the file arrived.",
      },
      {
        type: "h2",
        text: "2. Drive upload → Notion record",
      },
      {
        type: "p",
        text: "Create a page in your database for every new file. You get a searchable history without anyone filling out a form.",
      },
      {
        type: "h2",
        text: "3. Deliverable → Discord announcement",
      },
      {
        type: "p",
        text: "Keep your community in the loop the moment something ships.",
      },
      {
        type: "h2",
        text: "4. Drive change → Slack + Notion",
      },
      {
        type: "p",
        text: "A two-step flow that notifies the team and records the change. This is where the canvas starts to feel powerful.",
      },
      {
        type: "h2",
        text: "5. Batched daily digest",
      },
      {
        type: "p",
        text: "Add a wait step and send a single summary instead of a stream of pings. Good for busy channels and busy people.",
      },
      {
        type: "callout",
        text: "Pick one flow, publish it, and watch it run for a week before adding the next.",
      },
    ],
  },
  {
    slug: "how-credits-keep-pricing-predictable",
    title: "How credits keep automation pricing predictable",
    excerpt:
      "Per-task pricing is easy to understand, but it only works if the definition of a task is honest. Here is ours.",
    date: "November 22, 2026",
    author: "Abdullah Sheikh",
    tag: "Product",
    readingTime: "3 min read",
    blocks: [
      {
        type: "p",
        text: "Automation pricing gets confusing fast. Per-seat? Per-step? Per-app? We chose the simplest unit we could defend: one credit per workflow run.",
      },
      {
        type: "h2",
        text: "What a run means",
      },
      {
        type: "p",
        text: "A run is one published workflow executing from trigger to finish, regardless of how many actions are inside it. A three-step flow is still one credit.",
      },
      {
        type: "h2",
        text: "Why not count steps",
      },
      {
        type: "p",
        text: "Counting steps punishes good design. You should be able to add a Notion record and a Slack alert without worrying that the flow just got more expensive.",
      },
      {
        type: "h2",
        text: "No surprise overages",
      },
      {
        type: "p",
        text: "Free and Pro have fixed monthly credits. When you run out, flows pause until you upgrade or the month resets — there is no mystery invoice.",
      },
      {
        type: "callout",
        text: "Start free with 10 credits and see exactly what a run costs in the credit tracker.",
      },
    ],
  },
];
