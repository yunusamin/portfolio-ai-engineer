/**
 * Portfolio Data Configuration
 * Strictly adheres to the verified details for Yunus Amin.
 */

export const personalInfo = {
  name: "Yunus Amin",
  title: "CS Student & Aspiring AI Engineer",
  tagline: "Architecting intelligent multi-agent workflows and scalable AI automation systems.",
  about: [
    "I am a passionate Computer Science student with experience in designing and architecting intelligent multi-agent workflows. I specialize in developing clean, scalable, and efficient AI-powered solutions that solve real-world automation challenges.",
    "My interests include Agentic AI, AI automation, intelligent agents, and workflow engineering."
  ],
  coreSpecialization: "Designing, architecting, and deploying resilient multi-agent automation pipelines.",
  socials: {
    email: "yunuskhan11011@gmail.com",
    linkedin: "https://linkedin.com/in/yunus-amin",
    twitter: "https://x.com/yunus_amin"
  }
};

export const educationList = [
  {
    degree: "Bachelor of Science in Computer Science (BSCS)",
    institution: "Government Degree College (GDC), Hayatabad, Peshawar",
    duration: "2025 – 2029",
    semester: "3rd Semester",
    statusBadge: "3rd Semester",
    details: "Foundational computer science studies including data structures, algorithmic design, systems programming, and modern software architecture."
  },
  {
    degree: "Agentic AI Certification Course",
    institution: "Saylani Mass IT Training (SMIT), Peshawar",
    duration: "In Progress",
    semester: "Enrolled",
    statusBadge: "Currently Enrolled",
    details: "Specialized training focused on agentic AI architectures, autonomous decision-making loops, tool execution, and complex workflow orchestration."
  }
];

export const technicalSkills = [
  {
    category: "Programming Languages",
    description: "Core languages utilized for system logic, algorithms, and backend services.",
    skills: [
      {
        name: "Python",
        description: "Primary language for AI automation, scripting, and multi-agent systems."
      },
      {
        name: "C++",
        description: "Foundational language for performance-critical computing and data structures."
      }
    ]
  },
  {
    category: "AI & Automation",
    description: "Specialized focus in autonomous agents, multi-agent coordination, and workflows.",
    skills: [
      {
        name: "Agentic AI",
        description: "Designing autonomous cognitive loops with planning, tool invocation, and reflection."
      },
      {
        name: "Multi-Agent Systems",
        description: "Coordinating collaborative specialized agents to solve distributed, multi-step tasks."
      },
      {
        name: "n8n Workflow Automation",
        description: "Building production-grade, event-driven integration pipelines and webhook automation."
      }
    ]
  }
];

export const featuredProjects = [
  {
    id: "receipt-processing-workflow",
    title: "Automated Receipt Processing & Budget Alert Workflow",
    technology: "n8n Workflow Automation",
    category: "AI & Workflow Automation",
    badge: "Production Pipeline",
    description:
      "An automated n8n pipeline that extracts expense information from receipt images, updates financial spreadsheets, and sends automated email notifications when predefined budget thresholds are exceeded.",
    businessImpact:
      "Eliminates manual receipt transcription, protects against budget overruns in real time, and ensures immediate financial record consistency across business operations.",
    features: [
      "Automated receipt image processing.",
      "Expense data extraction.",
      "Automatic financial spreadsheet updates.",
      "Budget threshold monitoring.",
      "Automated email alerts when spending limits are exceeded."
    ],
    architecture: [
      { step: "01", name: "Image Ingestion", role: "Receives receipt uploads via webhook/trigger" },
      { step: "02", name: "Data Extraction", role: "Extracts vendor, line items, and monetary totals" },
      { step: "03", name: "Spreadsheet Sync", role: "Appends validated records into financial sheets" },
      { step: "04", name: "Threshold Analysis", role: "Compares cumulative spending against quota" },
      { step: "05", name: "Automated Alerts", role: "Dispatches instant email warnings on breach" }
    ]
  }
];

export const clientTestimonials = [
  {
    quote:
      "Yunus built an incredible receipt processing workflow using N8N for our financial operations. The automated budget alert feature saved us dozens of hours in manual tracking.",
    client: "Sarah Jenkins",
    position: "Operations Lead at Apex Tech",
    email: "sarah.jenkins@apextech.io"
  }
];

