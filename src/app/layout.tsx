import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fafafa",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Harsh Shah – AI, Flutter & SaaS Architect | Founder of CrewlyOps",
    template: "%s | Harsh Shah",
  },
  description:
    "Hire Harsh Shah, a remote AI, Flutter and SaaS architect for clients in the US, UK, Europe and India. 8+ years: agentic AI (MCP, RAG), mobile apps, Shopify Plus.",
  applicationName: "Harsh Shah Portfolio",
  metadataBase: new URL("https://harsuu.vercel.app"),
  alternates: {
    canonical: "https://harsuu.vercel.app",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    "Harsh Shah",
    "Harsh Shah developer",
    "hire freelance AI engineer",
    "remote AI developer",
    "freelance AI engineer India",
    "agentic AI developer",
    "Model Context Protocol developer",
    "RAG developer",
    "hire Flutter developer",
    "remote Flutter developer",
    "hire Flutter developer India",
    "Flutter app development",
    "Android app developer",
    "SaaS development consultant",
    "Next.js developer",
    "Shopify Plus developer",
    "freelance solutions architect",
    "solutions architect India",
    "CrewlyOps",
    "CrewlyOps founder",
  ],
  authors: [{ name: "Harsh Shah", url: "https://harsuu.vercel.app" }],
  creator: "Harsh Shah",
  publisher: "Harsh Shah",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Harsh Shah – AI, Flutter & SaaS Architect | Founder of CrewlyOps",
    description:
      "8+ years building agentic AI, Flutter mobile apps, SaaS platforms and Shopify stores. Founder of CrewlyOps. Book a free 30-min architecture call.",
    url: "https://harsuu.vercel.app",
    siteName: "Harsh Shah – Lead Solutions Architect",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_IN"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Shah – AI, Flutter & SaaS Architect | Founder of CrewlyOps",
    description:
      "8+ years building agentic AI, Flutter mobile apps, SaaS platforms and Shopify stores. Founder of CrewlyOps. Book a free 30-min architecture call.",
    creator: "@harsuu942",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  verification: {
    google: "OXgs0anpKeROa01q5CX6XqLrwGHCW3wkAeBsmeurzok",
  },
  classification: "Portfolio & Engineering Consulting",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://harsuu.vercel.app/#website",
      url: "https://harsuu.vercel.app",
      name: "Harsh Shah – Lead Solutions Architect",
      description: "Portfolio of Harsh Shah: Mobile, AI, Web & eCommerce Engineering.",
      publisher: {
        "@id": "https://harsuu.vercel.app/#person"
      }
    },
    {
      "@type": "Person",
      "@id": "https://harsuu.vercel.app/#person",
      name: "Harsh Shah",
      jobTitle: "Lead Mobile, AI, Web & eCommerce Solutions Architect; Founder of CrewlyOps",
      worksFor: { "@id": "https://crewlyops-team.netlify.app/#organization" },
      image: "https://harsuu.vercel.app/harsh_profile.jpg",
      url: "https://harsuu.vercel.app",
      sameAs: [
        "https://github.com/harsuu942",
        "https://www.linkedin.com/in/harsh-shah-16001b99",
        "https://cal.com/harsuu"
      ],
      knowsAbout: [
        "Flutter & Cross-Platform Mobile Applications",
        "Android Native (Kotlin/Java)",
        "Agentic AI & Model Context Protocol (MCP)",
        "Amazon Bedrock & AgentCore",
        "Retrieval-Augmented Generation (RAG) with ColBERT",
        "Milvus Vector Database",
        "Next.js & Modern SaaS Web Platforms",
        "Shopify Plus & Headless eCommerce",
        "AWS SageMaker & Apache Airflow MLOps",
        "Practice Management, HRMS & Indian Payroll SaaS"
      ],
      description: "Solutions architect delivering high-scale mobile applications, Agentic AI systems, modern SaaS web platforms, and custom Shopify storefronts."
    },
    {
      "@type": "Organization",
      "@id": "https://crewlyops-team.netlify.app/#organization",
      name: "CrewlyOps",
      url: "https://crewlyops-team.netlify.app",
      description: "Client work, GST and TDS tracking, attendance, leave and Indian payroll in one workspace for service businesses.",
      founder: { "@id": "https://harsuu.vercel.app/#person" },
      subjectOf: { "@type": "WebPage", url: "https://harsuu.vercel.app/crewlyops" }
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://harsuu.vercel.app/#service",
      name: "Harsh Shah – Technical Product & AI Consulting",
      image: "https://harsuu.vercel.app/harsh_profile.jpg",
      url: "https://harsuu.vercel.app",
      priceRange: "$$$",
      telephone: "+91 93138 38165",
      email: "harsh942.mi@gmail.com",
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Core Engineering Solutions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mobile App Development",
              description: "Cross-platform Flutter and native Android/iOS mobile applications with offline-first synchronization."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Agentic AI & Model Context Protocol (MCP)",
              description: "Autonomous tool-calling multi-agent systems, AWS Bedrock AgentCore, and natural-language BI querying."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Web Platforms & SaaS Development",
              description: "High-performance web applications built with Next.js, TypeScript, role-based dashboards, and APIs."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "eCommerce & Shopify Solutions",
              description: "Custom Shopify Plus storefronts, headless commerce architectures, and conversion-optimized checkout funnels."
            }
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://harsuu.vercel.app/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Who owns the intellectual property, fine-tuned model weights, and source code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You own 100% of all intellectual property, source code, data pipelines, and custom model weights. Everything is built directly inside your private repositories and cloud accounts under a strict mutual NDA."
          }
        },
        {
          "@type": "Question",
          "name": "How do you protect data privacy and ensure zero model leaks?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We deploy private open-source models (LLaMA 3, Mistral) on dedicated virtual private cloud (VPC) instances on AWS SageMaker or vLLM with zero data retention. Your proprietary enterprise data is never shared with third-party model trainers."
          }
        },
        {
          "@type": "Question",
          "name": "How do you eliminate AI hallucinations in production RAG pipelines?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We move past basic semantic chunking. We use ColBERT late-interaction re-ranking, Milvus binary quantization, and RAG Fusion with strict confidence-banding and honesty reason tags. Every response is verified using the RAGAS evaluation framework for faithfulness and context recall."
          }
        },
        {
          "@type": "Question",
          "name": "Can you integrate with our existing data stack (Airflow, Snowflake, AWS)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We have extensive experience managing 100+ production Airflow DAGs, AWS Bedrock AgentCore, Athena, Glue, and Amazon DataZone, bridging modern Model Context Protocol (MCP) tooling into legacy enterprise databases."
          }
        },
        {
          "@type": "Question",
          "name": "What engagement models do you offer for new client projects?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We offer two primary options: (1) Fixed-Scope Sprints (2–4 weeks) to deliver a working proof-of-concept, evaluation report, and technical prototype; and (2) Dedicated Retainers for full-lifecycle architecture, MLOps, and production mobile engineering."
          }
        },
        {
          "@type": "Question",
          "name": "Do you also build the front-end user experience and mobile apps for the AI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Unlike pure ML consultancies that leave you with raw Python scripts, we deliver complete end-to-end products: from backend models and MCP servers to cross-platform Flutter/iOS/Android mobile apps and responsive web interfaces."
          }
        }
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Anti-flash theme initialization */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.classList.add("dark")}else{document.documentElement.classList.remove("dark")}}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0c0c0d] dark:text-slate-100 transition-colors duration-300 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
