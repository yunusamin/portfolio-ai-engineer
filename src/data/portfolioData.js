/**
 * Centralized Landing Page Copy & Configuration
 * Edit all text, links, and placeholders from this single file.
 */

export const siteConfig = {
  brandName: "Amanah Automation",
  pronunciation: "Amanah (a-MAH-nah)",
  ownerName: "Yunus Amin",
  tagline: "AI agents and workflow automation for small businesses.",
  calLink: "[CAL_LINK]",
  navLinks: [
    { label: "Services", href: "#services", id: "services" },
    { label: "Work", href: "#work", id: "work" },
    { label: "About", href: "#about", id: "about" },
    { label: "Contact", href: "#contact", id: "contact" }
  ],
  socials: {
    email: "yunuskhan11011@gmail.com",
    linkedin: "https://linkedin.com/in/yunus-amin",
    github: "[GITHUB_URL]",
    twitter: "https://x.com/yunus_amin"
  }
};

export const heroData = {
  eyebrow: "Amanah Automation",
  h1: "I build AI agents and automations that save your team hours every week.",
  subtext:
    "Receipt processing, lead follow-up, reporting and more. Reliable n8n and Python workflows that replace manual work.",
  primaryCta: {
    label: "Book a Free Call",
    href: "[CAL_LINK]"
  },
  secondaryCta: {
    label: "See My Work",
    href: "#work"
  },
  visualTitle: "Multi-Agent Workflow"
};

export const servicesData = {
  label: "Services",
  title: "How I help your business save time",
  subtitle:
    "Practical AI and workflow automation built around the tools your team already uses.",
  items: [
    {
      id: "workflow-automation",
      title: "AI Workflow Automation (n8n)",
      description:
        "Connect your email, CRM, forms, and spreadsheets so repetitive multi-step tasks run automatically in the background.",
      outcomeLabel: "Typical outcome:",
      outcomeText: "Manual handoffs and copy-paste work replaced by reliable scheduled or trigger-based runs."
    },
    {
      id: "ai-agents",
      title: "AI Agents and Assistants",
      description:
        "Custom agents with tool calling that triage inquiries, draft follow-ups, summarize updates, and route tasks to the right person.",
      outcomeLabel: "Typical outcome:",
      outcomeText: "Faster response times on routine requests without adding extra headcount."
    },
    {
      id: "document-extraction",
      title: "Document and Data Extraction",
      description:
        "Turn receipts, invoices, and incoming forms into clean, structured rows in Google Sheets, Excel, or your database.",
      outcomeLabel: "Typical outcome:",
      outcomeText: "Zero manual data entry from PDFs and images, with consistent formatting every time."
    }
  ]
};

export const featuredWorkData = {
  label: "Featured Work",
  title: "Automated Receipt Processing and Budget Alert",
  badge: "[Demo Project]",
  subtitle:
    "An end-to-end n8n workflow that turns raw receipt uploads into live expense tracking and automated budget alerts.",
  loomOrScreenshotUrl: "[LOOM_OR_SCREENSHOT_URL]",
  caseStudy: {
    problem:
      "Manual receipt entry into spreadsheets is slow, error-prone, and leaves teams unaware when department spending crosses monthly limits.",
    solution:
      "An automated n8n pipeline ingests receipt images via webhook, extracts vendor, date, and totals, syncs rows to a financial spreadsheet, and checks cumulative spend against a budget threshold.",
    result:
      "Eliminates manual transcription, keeps expense sheets up to date in real time, and sends an immediate email alert when spending exceeds the set limit."
  },
  pipelineTitle: "5-Step Pipeline",
  pipelineHint: "Click any step to inspect its role and sample payload",
  steps: [
    {
      id: "ingest",
      number: "01",
      title: "Receipt Ingestion",
      subtitle: "Webhook Trigger",
      description:
        "Incoming receipt images (JPEG, PNG, PDF) are captured through an automated n8n webhook listener from uploads or email attachments.",
      output: "Binary image buffer & metadata payload"
    },
    {
      id: "extract",
      number: "02",
      title: "Expense Extraction",
      subtitle: "Document Parsing",
      description:
        "Parses receipt text to extract structured fields: vendor name, date, category, subtotal, tax, and grand total.",
      output: '{ "vendor": "Apex Hardware", "total": 420.50, "category": "Operations" }'
    },
    {
      id: "sync",
      number: "03",
      title: "Spreadsheet Sync",
      subtitle: "Financial Ledger",
      description:
        "Appends the validated expense record directly into the company accounting sheet so records stay current without manual entry.",
      output: "Row appended to Master_Expenses_2026"
    },
    {
      id: "monitor",
      number: "04",
      title: "Budget Monitor",
      subtitle: "Threshold Check",
      description:
        "Compares month-to-date aggregate spending against the predefined budget quota and flags any overrun.",
      output: "Condition: CurrentSpend ($9,450) > Threshold ($8,000) => TRUE"
    },
    {
      id: "alert",
      number: "05",
      title: "Automated Alert",
      subtitle: "Email Notification",
      description:
        "Dispatches an instant alert email with the expense breakdown and receipt reference when the budget limit is exceeded.",
      output: "Dispatched alert email to Operations Lead"
    }
  ]
};

export const trustData = {
  title: "How I handle your data",
  items: [
    "Only the permissions each workflow needs",
    "Error alerts, so failures never go unnoticed",
    "Written handoff notes with every project",
    "Clear scope and price before work starts",
    "Your data is never shared or reused"
  ]
};

export const skillsData = {
  label: "Skills",
  title: "Tools & Technologies",
  subtitle: "Core stack used to build dependable agents, integrations, and backend logic.",
  items: [
    "n8n",
    "Agentic AI",
    "Multi-Agent Systems",
    "LLM tool calling",
    "Webhooks and APIs",
    "Python",
    "C++"
  ]
};

export const aboutData = {
  label: "About",
  title: "Who I Am",
  photoUrl: "[PHOTO]",
  initials: "YA",
  introPrefix: "Hi, I'm ",
  boldName: "Yunus Amin",
  introSuffix:
    ", the developer behind Amanah Automation. I build AI agents and n8n workflow automations that take repetitive work off your team's plate. I focus on clear scope, reliable workflows and simple handoffs, so you always know how things run. Amanah means something entrusted to your care. It's the standard I hold my work to.",
  credentials: "BSCS student | Agentic AI certification, Saylani Mass IT Training"
};

export const ctaBandData = {
  headline: "Have a repetitive process eating your team's time? Let's automate it.",
  buttonLabel: "Book a Free Call",
  buttonHref: "[CAL_LINK]"
};

export const contactData = {
  label: "Contact",
  title: "Get in Touch",
  subtitle:
    "Tell Amanah Automation what manual process you want to automate, or reach out directly.",
  formTitle: "Send a Message to Amanah Automation",
  formspreeEndpoint: "[FORMSPREE_ENDPOINT]",
  successMessage: "Thanks, I'll reply within 24 hours",
  availabilityTitle: "Prefer a quick call?",
  availabilityText:
    "Book a short discovery call to walk through your workflow and see what can be automated."
};
