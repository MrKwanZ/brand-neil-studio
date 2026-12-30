"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, PageSection } from "@/components/PageSection";
import { Reveal } from "@/components/Reveal";
import { availabilityCopy, type ProjectAvailability, type ProjectKind } from "@/lib/projects";

export type ProjectListItem = {
  slug: string;
  title: string;
  category: string;
  year: string;
  kind: ProjectKind;
  evidence: string;
  summary: string;
  problem: string;
  outcome: string;
  image: StaticImageData | string;
  availability: ProjectAvailability;
};

export function ProjectsList({
  projects,
  variant = "archive",
}: {
  projects: ProjectListItem[];
  variant?: "stories" | "archive";
}) {
  const isStories = variant === "stories";
  const Heading = isStories ? "h2" : "h1";

  return (
    <PageSection id={isStories ? "projects" : "project"} labelledBy="project-heading">
      <div className="mx-auto w-full max-w-300">
        <Reveal>
          <Heading
            id="project-heading"
            className="mt-4 max-w-170 text-4xl leading-10 font-medium text-balance md:text-5xl md:leading-none"
          >
            Projects
          </Heading>
          {isStories ? (
            <p className="mt-4 max-w-170 text-base leading-6 text-pretty text-muted-foreground">
              Personal products I have designed and built.
            </p>
          ) : null}
        </Reveal>

        <ProjectGroup projects={projects} variant={variant} />

        {isStories ? (
          <Reveal delay={120} className="mt-8 flex justify-end">
            <Link href="/projects" className="btn-secondary">
              Browse the full archive
            </Link>
          </Reveal>
        ) : null}
      </div>
    </PageSection>
  );
}

function ProjectGroup({
  projects,
  variant,
}: {
  projects: ProjectListItem[];
  variant: "stories" | "archive";
}) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <div className="mt-12">
      {variant === "stories" ? (
        <div className="mt-8 space-y-10">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <Link
                href={`/projects/${project.slug}`}
                className="block rounded-[40px] bg-card p-6 md:p-8"
              >
                <div className="flex justify-end">
                  <ProjectAvailabilityMark status={project.availability} />
                </div>
                <div className="mt-4 grid items-center gap-8 md:grid-cols-[minmax(0,1.1fr)_1fr]">
                  <div className="relative aspect-16/10 overflow-hidden rounded-[40px] bg-sand">
                    <Image
                      src={project.image}
                      alt={`${project.title} product screen`}
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="eyebrow">
                      {project.evidence} · {project.year}
                    </p>
                    <h3 className="mt-3 text-2xl leading-8 font-medium">{project.title}</h3>
                    <p className="mt-3 text-pretty text-sm text-muted-foreground">
                      {project.outcome}
                    </p>
                    <span className="btn-text mt-4">
                      Read the build
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <Link
                href={`/projects/${project.slug}`}
                className="group shadow-lift flex h-full flex-col overflow-hidden rounded-[40px] bg-card transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
              >
                <div className="relative aspect-16/10 w-full bg-sand">
                  <Image
                    src={project.image}
                    alt={`${project.title} product screen`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute top-4 right-4 rounded-full bg-card px-3 py-2">
                    <ProjectAvailabilityMark status={project.availability} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="eyebrow">
                    {project.evidence} · {project.year}
                  </p>
                  <h3 className="mt-3 flex items-center gap-1 text-2xl leading-8 font-medium">
                    {project.title}
                    <ArrowUpRight className="h-4 w-4" />
                  </h3>
                  <p className="mt-3 text-pretty text-sm text-muted-foreground">
                    {project.summary}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectAvailabilityMark({ status }: { status: ProjectAvailability }) {
  const { label, tone } = availabilityCopy[status];
  return <Eyebrow tone={tone}>{label}</Eyebrow>;
}
