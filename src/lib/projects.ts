import type { StaticImageData } from "next/image";
import companyImg from "@/assets/project-company.jpg";
import ecommerceImg from "@/assets/project-ecommerce.jpg";
import saasImg from "@/assets/project-saas.jpg";

export type TechKey =
  | "python"
  | "fastapi"
  | "langchain"
  | "langgraph"
  | "openai"
  | "typescript"
  | "react"
  | "nextjs"
  | "node"
  | "express"
  | "nestjs"
  | "prisma"
  | "mongodb"
  | "postgres"
  | "githubactions"
  | "expo"
  | "aws"
  | "docker"
  | "graphql"
  | "paypal";

export type ProjectKind = "personal-product" | "client-engagement";

export type ProjectAvailability = "live" | "open-source" | "coming-soon";

export const availabilityCopy: Record<
  ProjectAvailability,
  { label: string; tone: "live" | "soon" }
> = {
  live: { label: "Live", tone: "live" },
  "open-source": { label: "Open source", tone: "live" },
  "coming-soon": { label: "Coming soon", tone: "soon" },
};

export type ProjectNarrative = {
  problem: string;
  constraints: string;
  decisions: string;
  implementation: string;
  outcome: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  kind: ProjectKind;
  summary: string;
  description: string;
  image: StaticImageData;
  highlights: string[];
  narrative: ProjectNarrative;
  tech: TechKey[];
  githubUrl: string;
  galleryFolder?: string;
  galleryAlts?: string[];
  availability: ProjectAvailability;
  liveUrl?: string;
  liveNote?: string;
};

export const projects: Project[] = [
  {
    slug: "myclub",
    title: "MyClub",
    category: "Sports and SaaS",
    year: "2026",
    kind: "personal-product",
    summary: "A multi-tenant soccer club management platform for managers and players.",
    description:
      "A personal product for amateur soccer clubs to run rosters, calendars, matchday lineups, attendance, finances, and inventory in one place. Managers operate from the web or mobile, while players RSVP, track fixtures, and report availability from mobile or web.",
    image: saasImg,
    highlights: [
      "Multi-club accounts with role-based switching between manager and player views",
      "Interactive 11-player pitch lineup builder with custom club jerseys and PNG export",
      "Web and Expo mobile parity with CSV imports, Recharts analytics, and a 3-day notification centre",
    ],
    narrative: {
      problem:
        "I need a unified platform where amateur soccer clubs can coordinate rosters, training and match calendars, lineups, attendance, finances, and equipment without scattering records across disconnected tools.",
      constraints:
        "One login has to support multiple clubs with per-club roles, keep every record isolated by club, enforce a 12-hour pre-kickoff RSVP lock, and stay practical for both managers in the browser and players on mobile.",
      decisions:
        "I organized the codebase as npm workspaces sharing Zod schemas and domain helpers between a Next.js web app, an Expo mobile client, and a NestJS API backed by Prisma and PostgreSQL, with GitHub Actions deploying to AWS.",
      implementation:
        "With TypeScript, React, Next.js, Node.js, NestJS, Prisma, PostgreSQL, and Expo, I built multi-club auth and club switching, CSV bulk imports, an interactive pitch lineup builder, financial and yearly win/draw/loss charts, attendance tracking, and a 3-day notification centre.",
      outcome:
        "MyClub is still in development toward a lean AWS pilot, with manager, player, and super-admin flows on web and Expo mobile.",
    },
    tech: [
      "typescript",
      "react",
      "nextjs",
      "node",
      "nestjs",
      "prisma",
      "postgres",
      "githubactions",
      "expo",
      "aws",
    ],
    githubUrl: "https://github.com/MrKwanZ/myclub",
    galleryFolder: "myclub",
    galleryAlts: ["MyClub manager finance dashboard with balance, income, expense, and charts"],
    availability: "coming-soon",
  },
  {
    slug: "bestock-analyzer",
    title: "Bestock Analyzer",
    category: "Finance and investment",
    year: "2026",
    kind: "personal-product",
    summary:
      "A personal stock analyzer that finds the day's top NASDAQ performer and drafts a buy or sell note.",
    description:
      "A personal product that finds the best-performing NASDAQ stock of the day. It pulls market data, runs sentiment analysis, draws performance charts, and helps decide whether to buy or sell.",
    image: companyImg,
    highlights: [
      "Basic and advanced analysis paths from the same market inputs",
      "Email reporting for the day's stock analysis",
      "Charts and sentiment drawn from Finnhub, YFinance, and SerpAPI",
    ],
    narrative: {
      problem:
        "I needed a stock analyzer that could find the best-performing NASDAQ stock of the day and help decide whether to buy or sell.",
      constraints:
        "It had to turn market data, sentiment, and charts into a choice between a basic and an advanced analysis, all from reliable sources.",
      decisions:
        "I chose Finnhub, YFinance, and SerpAPI for reliability, accuracy, and low latency.",
      implementation:
        "With Python, FastAPI, LangChain, LangGraph, and OpenAI, I built a multi-step agent that fetches market data, retrieves news, runs sentiment analysis, generates charts, and delivers the report.",
      outcome:
        "I shipped a personal stock analyzer that identifies the day's top NASDAQ performer and returns a basic or advanced analysis.",
    },
    tech: ["python", "fastapi", "langchain", "langgraph", "openai"],
    githubUrl: "https://github.com/MrKwanZ/bestock-analyzer",
    galleryFolder: "bestock",
    galleryAlts: [
      "Bestock Analyzer home screen",
      "Bestock Analyzer analysis form",
      "Bestock Analyzer results view",
      "Bestock Analyzer chart view",
      "Bestock Analyzer report view",
      "Bestock Analyzer email report",
      "Bestock Analyzer advanced analysis",
    ],
    availability: "open-source",
  },
  {
    slug: "ncshop",
    title: "NCShop",
    category: "E-commerce",
    year: "2020",
    kind: "personal-product",
    summary:
      "A personal storefront with catalogue, cart, PayPal checkout, and an admin for orders.",
    description:
      "A personal product for displaying and selling products online. I built the catalogue, cart, checkout, and admin from scratch. This is a personal store build, not a client shop.",
    image: ecommerceImg,
    highlights: [
      "Custom cart and PayPal checkout for one-off orders",
      "Inventory stays in sync between the storefront and the admin",
      "Order dashboard with fulfilment and refund flows",
    ],
    narrative: {
      problem:
        "I needed a storefront that could show products, take an order, and hand that order to an admin for fulfillment.",
      constraints:
        "The catalogue, cart, and checkout had to be built from scratch, including a third-party payment gateway for one-off orders.",
      decisions:
        "I designed a product catalog with search and pagination, a shopping cart, and a multi-step checkout from sign-in to place order.",
      implementation:
        "With MongoDB, Express, React, Node, and the PayPal API, I built the catalog, cart, checkout, and an admin dashboard for products, users, and orders.",
      outcome:
        "I shipped a personal online store with checkout, admin fulfilment, and a public demo that may take a moment to wake.",
    },
    tech: ["react", "express", "node", "mongodb", "paypal"],
    githubUrl: "https://github.com/MrKwanZ/ncshop",
    galleryFolder: "ncshop",
    galleryAlts: [
      "NCShop product catalogue",
      "NCShop product detail",
      "NCShop shopping cart",
      "NCShop sign-in",
      "NCShop shipping step",
      "NCShop payment step",
      "NCShop order confirmation",
      "NCShop admin product list",
      "NCShop admin order list",
      "NCShop admin user list",
      "NCShop admin dashboard",
    ],
    availability: "live",
    liveUrl: "https://ncshop.onrender.com/",
    liveNote: "NOTE: The public demo may take a moment to wake on first open.",
  },
];

export function sortProjectsByLatestYear<T extends Pick<Project, "year">>(
  items: readonly T[],
): T[] {
  return [...items].sort((a, b) => Number(b.year) - Number(a.year));
}

const availabilityRank: Record<ProjectAvailability, number> = {
  live: 0,
  "open-source": 1,
  "coming-soon": 2,
};

export function sortProjectsForShowcase<T extends Pick<Project, "year" | "availability">>(
  items: readonly T[],
): T[] {
  return [...items].sort((a, b) => {
    const availabilityDelta = availabilityRank[a.availability] - availabilityRank[b.availability];
    if (availabilityDelta !== 0) {
      return availabilityDelta;
    }
    return Number(b.year) - Number(a.year);
  });
}

export function evidenceLabel(kind: ProjectKind) {
  return kind === "client-engagement" ? "Client engagement" : "Personal product";
}

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export function getProjectNeighbors(slug: string) {
  const ordered = sortProjectsForShowcase(projects);
  const index = ordered.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? ordered[index - 1] : undefined,
    next: index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : undefined,
  };
}
