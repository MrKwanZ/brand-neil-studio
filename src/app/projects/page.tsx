import type { Metadata } from "next";
import { ProjectsList } from "@/components/ProjectsList";
import { getProjectSummaries } from "@/lib/project-gallery";

const title = "Projects — Brand Neil Studio";
const description =
  "Personal products by Neil, including a soccer club management platform, a stock analysis product, and an online store.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title,
    description,
    url: "/projects",
  },
  twitter: {
    title,
    description,
  },
};

export default function ProjectsPage() {
  return <ProjectsList variant="archive" projects={getProjectSummaries()} />;
}
