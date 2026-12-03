import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Love Kumar Agrawal",
  initials: "LA",
  url: "https://lovekumaragrawal.vercel.app",
  location: "India",
  locationLink: "https://www.google.com/maps/place/India",
  description:
    "Backend & AI engineer. I build LLM agents, payments and cloud backends for startups.",
  summary:
    "I'm a backend and AI engineer with 2+ years of building production systems for US and Australian startups: LLM agents with tool calling, RAG, Stripe payments and AWS/GCP infrastructure. At [WhatBytes](https://www.whatbytes.com/) I'm the lead engineer on most of my client projects, from the first commit to production. Recent work includes an AI stylist live on 7 Shopify stores (AirRobe), a coworking marketplace backend with 400+ paid bookings (Wayo), an LLM pipeline for wealth advisors (Shatterpoint) and an AI voice-calling platform (Rezora). I also worked with Raven (YC S22). Before WhatBytes, I built Scrapy crawlers and REST APIs at Ergosphere Solutions.",
  avatarUrl: "/me.jpg",
  skills: [
    "Python",
    "TypeScript",
    "JavaScript",
    "SQL",
    "Go",
    "Django / DRF",
    "FastAPI",
    "Node.js",
    "NestJS",
    "Celery",
    "Scrapy",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "OpenAI",
    "Gemini (Vertex AI)",
    "Claude API",
    "LangChain",
    "RAG",
    "Tool calling",
    "Pinecone",
    "pgvector",
    "LiveKit",
    "LLM evals",
    "AWS",
    "GCP",
    "Terraform",
    "Docker",
    "GitHub Actions",
    "React",
    "Next.js",
    "Shopify",
    "Stripe",
    "Claude Code"
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "loveagrawal204@gmail.com",
    tel: "+91 6397640050",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/LoveKumarAgrawal",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/love-kumar-agrawal-898337281/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/love_agrawal99",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:loveagrawal204@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "WhatBytes",
      badges: [],
      href: "https://www.whatbytes.com/",
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/whatbytes.png",
      start: "Nov 2025",
      end: "Present",
      description:
        "Lead engineer on concurrent client projects for US and Australian startups.\n\n• AirRobe (Australia): Built AIRE Stylist, an AI sizing and styling assistant (Gemini on Vertex AI, tool calling), now live on 7 Shopify merchant stores. Made it production-safe with prompt-injection guards, rate limits, model fallback and an eval harness. Helped migrate 4 services from AWS to GCP with Terraform and fixed 32 critical Dependabot alerts.\n• Wayo (US): Built the Django/DRF backend from the first commit to production. It now serves 500+ users and 400+ paid bookings, with 1,600+ automated tests. Built Stripe payments: PaymentIntents, Connect Express payouts and an in-house membership engine with Celery renewals. Row locks prevent double-booking.\n• Shatterpoint (US): Cut brokerage-statement processing from 7.5 min to under 2 min by moving to a PDF → Markdown → LLM pipeline. Built Client Briefs, which generates LLM-written client reviews for advisors. Stopped a runaway LLM job (1,709 GPT-4o calls) and cut snapshot time from 98 s to 20.5 s.\n• Rezora: Fixed dropped calls on an AI voice-agent platform (LiveKit), reaching 0 cold starts across ~980 production calls. Rebuilt AWS infra with CloudFormation and push-to-deploy CI/CD, and reconciled 106 paying customers against Stripe.\n• MeetCaria: Led a 2-engineer team building an LLM agent that runs ~20 actions from chat or voice (FastAPI, OpenAI, Whisper).\n• TaxLab: Built a tax-law RAG assistant (LangChain, Pinecone, pgvector) with query rewriting, source citations and a spreadsheet Q&A agent.",
    },
    {
      company: "WhatBytes",
      badges: [],
      href: "https://www.whatbytes.com/",
      location: "Remote",
      title: "Frontend Developer Intern",
      logoUrl: "/whatbytes.png",
      start: "May 2025",
      end: "Oct 2025",
      description:
        "Promoted to Software Engineer in Nov 2025.\n\n• Raven (YC S22): Built auth, alerting and PDF-report APIs for an LLM safety-incident agent while its Go APIs were moved to FastAPI.\n• Inpixr: Hardened a stock-photo marketplace's image pipeline (Celery on SQS, S3). Staggered dispatch fixed SQS pool exhaustion on bulk uploads, and I added requeueing of stuck jobs and presigned direct-to-S3 uploads. Also built the masonry infinite-scroll gallery.\n• Shatterpoint: Built frontend features for the Next.js portfolio-analysis app used by wealth advisors.",
    },
    {
      company: "Ergosphere Solutions",
      href: "https://www.linkedin.com/company/ergosphere-solutions/",
      badges: [],
      location: "Remote",
      title: "Software Developer Intern",
      logoUrl: "/ignis_tech_solution.png",
      start: "Sep 2024",
      end: "Feb 2025",
      description:
        "• Agriscraper: Built Scrapy crawlers and API integrations that pull product and pricing data from Australian agricultural retailers, so the client could price below competitors.\n• Built REST APIs in Node.js and Django (auth, centralized error handling) and an internal RAG search over engineering docs (OpenAI, vector DB).",
    }
  ],
  education: [
    {
      school: "GLA University",
      href: "https://www.gla.ac.in/",
      degree: "Bachelor of Computer Applications (BCA Honours)",
      logoUrl: "/GLA_University.png",
      start: "2022",
      end: "2025",
    }
  ],
  projects: [
    {
      title: "AlgoArena",
      href: "https://github.com/LoveKumarAgrawal/AlgoArena",
      dates: "",
      active: true,
      description:
        "A competitive programming platform with timed contests, leaderboards and in-browser code execution. Code runs in sandboxed Docker containers through Judge0, with an asynchronous webhook-based judging pipeline. It's a Turborepo monorepo built with Next.js, Express, Prisma and Zod, and uses the Monaco editor.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Turborepo",
        "Node.js",
        "Express.js",
        "Prisma",
        "PostgreSQL",
        "Zod",
        "Docker",
        "Judge0"
      ],
      links: [
        {
          type: "Demo",
          href: "https://drive.google.com/file/d/1Rkao8p1k1RCNJ7gPqmQ9M2diwcEOMSn2/view?usp=drive_link",
          icon: <Icons.youtube className="size-3" />,
        },
        {
          type: "Github",
          href: "https://github.com/LoveKumarAgrawal/AlgoArena",
          icon: <Icons.github className="size-3" />,
        }
      ],
      image: "/AlgoArena.png",
      video: "",
    },
    {
      title: "Decentralized CrowdFunding Platform",
      href: "https://github.com/LoveKumarAgrawal/decentralized-crowdfunding-platform",
      dates: "Jan 2025 - March 2025",
      active: true,
      description:
        "Built a decentralized crowdfunding app with campaign creation and funding on the blockchain. Implemented wallet-based authentication for secure, seamless interaction and fund management. Integrated smart contracts using Wagmi, Viem, and React Query for reliable, high-performance UX.",
      technologies: [
        "Next.js",
        "Typescript",
        "TailwindCSS",
        "Solidity",
        "Wagmi",
        "Viem",
        "Tanstack React Query",
        "Foundry"
      ],
      links: [
        {
          type: "Github",
          href: "https://github.com/LoveKumarAgrawal/decentralized-crowdfunding-platform",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/crowdfunding_platform.png",
      video: "",
    },
    {
      title: "Certify Track",
      href: "https://github.com/LoveKumarAgrawal/Certify-Track-Backend",
      dates: "May 2024 - June 2024",
      active: true,
      description:
        "Designed a role-based system to streamline certificate handling among students, teachers, and administrators. Empowered students to manage their certificate uploads while enabling teachers to approve or reject submissions with administrative oversight for user management using role-based access. Delivered a seamless user experience with a clean, responsive interface. ",
      technologies: [
        "Next.js",
        "NestJS",
        "Typescript",
        "MongoDB",
        "Material UI",
      ],
      links: [
        {
          type: "Source (frontend)",
          href: "https://github.com/LoveKumarAgrawal/Certify-Track-Frontend",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Source (backend)",
          href: "https://github.com/LoveKumarAgrawal/Certify-Track-Backend",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Certify_Track.png",
      video: "",
    },
    {
      title: "StorEase",
      href: "https://stor-ease.vercel.app/",
      dates: "",
      active: true,
      description:
        "StorEase is a streamlined cloud storage solution designed to securely store and manage your digital files, including images, videos, and text documents. Built for simplicity and efficiency, StorEase offers an intuitive interface and reliable performance, making it easy to upload, access, and organize your content anytime, anywhere.",
      technologies: [
        "Next.js",
        "Typescript",
        "TailwindCSS",
        "Shadcn UI",
        "Appwrite"
      ],
      links: [
        {
          type: "Website",
          href: "https://stor-ease.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LoveKumarAgrawal/StorEase",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/storease.png",
      video: "",
    },
    {
      title: "Anonymous Feedback",
      href: "https://anonymous-feedback-two.vercel.app/",
      dates: "Dec 2024 - Jan 2025",
      active: true,
      description:
        "Created a platform where users can receive anonymous feedback via a shareable link without compromising their identity. Implemented features to moderate incoming messages, including accept/reject workflows. Prioritized UI simplicity and responsiveness to improve engagement. ",
      technologies: [
        "Next.js",
        "Typescript",
        "MongoDB",
        "TailwindCSS",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://anonymous-feedback-two.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LoveKumarAgrawal/anonymous-feedback",
          icon: <Icons.github className="size-3" />,
        }
      ],
      image: "/anonymous-feedback.png",
      video: "",
    }
  ],
} as const;
